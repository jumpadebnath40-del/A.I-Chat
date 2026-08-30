const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  deviceType: {
    type: String,
    enum: ['light', 'fan', 'tv', 'footlight', 'music', 'other'],
    required: true
  },
  status: {
    type: String,
    enum: ['on', 'off'],
    default: 'off'
  },
  properties: {
    brightness: Number,
    color: String,
    speed: Number,
    volume: Number,
    channel: String
  },
  location: String,
  apiEndpoint: String,
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Device', deviceSchema);
