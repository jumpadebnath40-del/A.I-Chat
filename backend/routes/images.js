const express = require('express');
const router = express.Router();
const { Configuration, OpenAIApi } = require('openai');
const Image = require('../models/Image');
const auth = require('../middleware/auth');

const openai = new OpenAIApi(
  new Configuration({
    apiKey: process.env.OPENAI_API_KEY
  })
);

// Generate image from prompt
router.post('/generate', auth, async (req, res) => {
  try {
    const { prompt, size = '512x512' } = req.body;

    if (!prompt || prompt.trim() === '') {
      return res.status(400).json({ error: 'Prompt cannot be empty' });
    }

    // Generate image using DALL-E
    const image = await openai.createImage({
      prompt,
      n: 1,
      size,
      response_format: 'url'
    });

    const imageUrl = image.data.data[0].url;

    // Save to database
    const savedImage = new Image({
      user: req.user.id,
      prompt,
      imageUrl,
      size,
      generatedBy: 'dall-e'
    });

    await savedImage.save();

    res.json({
      imageId: savedImage._id,
      imageUrl,
      prompt,
      createdAt: savedImage.createdAt
    });

  } catch (error) {
    console.error('Image generation error:', error);
    res.status(500).json({ error: 'Failed to generate image' });
  }
});

// Get user's generated images
router.get('/', auth, async (req, res) => {
  try {
    const images = await Image.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(images);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch images' });
  }
});

// Like/Unlike image
router.put('/:imageId/like', auth, async (req, res) => {
  try {
    const image = await Image.findById(req.params.imageId);

    if (!image) {
      return res.status(404).json({ error: 'Image not found' });
    }

    image.liked = !image.liked;
    await image.save();

    res.json(image);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update image' });
  }
});

// Delete image
router.delete('/:imageId', auth, async (req, res) => {
  try {
    const image = await Image.findByIdAndDelete(req.params.imageId);

    if (!image) {
      return res.status(404).json({ error: 'Image not found' });
    }

    res.json({ message: 'Image deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete image' });
  }
});

module.exports = router;
