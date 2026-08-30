const express = require('express');
const router = express.Router();
const Device = require('../models/Device');
const auth = require('../middleware/auth');
const axios = require('axios');

// Get all user devices
router.get('/', auth, async (req, res) => {
  try {
    const devices = await Device.find({ user: req.user.id });
    res.json(devices);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch devices' });
  }
});

// Add new device
router.post('/', auth, async (req, res) => {
  try {
    const { name, deviceType, location, apiEndpoint } = req.body;

    if (!name || !deviceType) {
      return res.status(400).json({ error: 'Name and deviceType are required' });
    }

    const device = new Device({
      user: req.user.id,
      name,
      deviceType,
      location,
      apiEndpoint
    });

    await device.save();
    res.json(device);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add device' });
  }
});

// Control device
router.post('/:deviceId/control', auth, async (req, res) => {
  try {
    const { action, brightness, speed, volume, channel, color } = req.body;
    const device = await Device.findById(req.params.deviceId);

    if (!device) {
      return res.status(404).json({ error: 'Device not found' });
    }

    // Update device status and properties
    if (action === 'on') device.status = 'on';
    if (action === 'off') device.status = 'off';
    if (brightness !== undefined) device.properties.brightness = brightness;
    if (speed !== undefined) device.properties.speed = speed;
    if (volume !== undefined) device.properties.volume = volume;
    if (channel !== undefined) device.properties.channel = channel;
    if (color !== undefined) device.properties.color = color;

    device.lastUpdated = new Date();

    // Send command to device if API endpoint exists
    if (device.apiEndpoint) {
      try {
        await axios.post(device.apiEndpoint, {
          action,
          brightness,
          speed,
          volume,
          channel,
          color
        });
      } catch (error) {
        console.error('Failed to send command to device:', error);
      }
    }

    await device.save();
    res.json(device);

  } catch (error) {
    res.status(500).json({ error: 'Failed to control device' });
  }
});

// Delete device
router.delete('/:deviceId', auth, async (req, res) => {
  try {
    const device = await Device.findByIdAndDelete(req.params.deviceId);

    if (!device) {
      return res.status(404).json({ error: 'Device not found' });
    }

    res.json({ message: 'Device deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete device' });
  }
});

module.exports = router;
