const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000'
}));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-chat', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'AI Chat API Server', version: '1.0.0' });
});

// Chat API routes
const chatRoutes = require('./routes/chat');
app.use('/api/chat', chatRoutes);

// Image generation routes
const imageRoutes = require('./routes/images');
app.use('/api/images', imageRoutes);

// Devices/Smart Home routes
const deviceRoutes = require('./routes/devices');
app.use('/api/devices', deviceRoutes);

// Music routes
const musicRoutes = require('./routes/music');
app.use('/api/music', musicRoutes);

// Calls routes
const callRoutes = require('./routes/calls');
app.use('/api/calls', callRoutes);

// User routes
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

// Socket.io events
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  // Chat events
  socket.on('send_message', (data) => {
    io.emit('receive_message', data);
  });

  // Video call events
  socket.on('initiate_call', (data) => {
    socket.broadcast.emit('incoming_call', data);
  });

  socket.on('accept_call', (data) => {
    io.emit('call_accepted', data);
  });

  socket.on('end_call', (data) => {
    io.emit('call_ended', data);
  });

  // Device control events
  socket.on('device_control', (data) => {
    io.emit('device_updated', data);
  });

  // Music events
  socket.on('play_music', (data) => {
    io.emit('music_playing', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = { app, io };
