const express = require('express');
const router = express.Router();
const { Configuration, OpenAIApi } = require('openai');
const ChatMessage = require('../models/ChatMessage');
const auth = require('../middleware/auth');

const openai = new OpenAIApi(
  new Configuration({
    apiKey: process.env.OPENAI_API_KEY
  })
);

// Send message and get AI response
router.post('/', auth, async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message || message.trim() === '') {
      return res.status(400).json({ error: 'Message cannot be empty' });
    }

    // Get AI response
    const completion = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'user', content: message }
      ],
      max_tokens: 1000,
      temperature: 0.7
    });

    const aiResponse = completion.data.choices[0].message.content;

    // Save message to database
    const chatMessage = new ChatMessage({
      user: req.user.id,
      message,
      response: aiResponse
    });

    await chatMessage.save();

    res.json({
      message,
      response: aiResponse,
      messageId: chatMessage._id
    });

  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process message' });
  }
});

// Get chat history
router.get('/history', auth, async (req, res) => {
  try {
    const messages = await ChatMessage.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// Clear chat history
router.delete('/history', auth, async (req, res) => {
  try {
    await ChatMessage.deleteMany({ user: req.user.id });
    res.json({ message: 'Chat history cleared' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to clear history' });
  }
});

module.exports = router;
