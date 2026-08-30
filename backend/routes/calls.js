const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const twilio = require('twilio');

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// Get Twilio access token
router.post('/token', auth, async (req, res) => {
  try {
    const { identity, room } = req.body;

    if (!identity || !room) {
      return res.status(400).json({ error: 'Identity and room are required' });
    }

    const AccessToken = twilio.jwt.AccessToken;
    const VideoGrant = AccessToken.VideoGrant;

    const token = new AccessToken(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_API_KEY,
      process.env.TWILIO_API_SECRET
    );

    token.identity = identity;
    token.addGrant(new VideoGrant({ room }));

    res.json({
      token: token.toJwt(),
      roomName: room
    });

  } catch (error) {
    console.error('Token error:', error);
    res.status(500).json({ error: 'Failed to generate token' });
  }
});

// Initiate call
router.post('/initiate', auth, async (req, res) => {
  try {
    const { recipientId, callType = 'video' } = req.body;

    res.json({
      callId: `call_${Date.now()}`,
      callType,
      initiatorId: req.user.id,
      recipientId,
      status: 'initiated',
      timestamp: new Date()
    });

  } catch (error) {
    res.status(500).json({ error: 'Failed to initiate call' });
  }
});

// Get active calls
router.get('/active', auth, async (req, res) => {
  try {
    res.json({
      activeCalls: [],
      message: 'No active calls'
    });

  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch active calls' });
  }
});

// End call
router.post('/:callId/end', auth, async (req, res) => {
  try {
    res.json({
      callId: req.params.callId,
      status: 'ended',
      endedAt: new Date()
    });

  } catch (error) {
    res.status(500).json({ error: 'Failed to end call' });
  }
});

module.exports = router;
