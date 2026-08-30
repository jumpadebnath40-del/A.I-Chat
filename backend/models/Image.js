const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  prompt: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  localPath: String,
  generatedBy: {
    type: String,
    enum: ['dall-e', 'replicate', 'stable-diffusion'],
    default: 'dall-e'
  },
  size: {
    type: String,
    enum: ['256x256', '512x512', '1024x1024'],
    default: '512x512'
  },
  tags: [String],
  liked: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Image', imageSchema);
