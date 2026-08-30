# AI Chat - Intelligent Multi-Purpose Assistant

A sophisticated AI chat platform with image generation, group video calls, smart home control, and music streaming capabilities.

## Features

### 🤖 AI Chat
- Real-time chat interface with AI responses
- Context-aware conversations
- Multi-user support
- Chat history and persistence

### 🎨 Image Generation
- Generate images from text descriptions
- Integration with popular image generation APIs
- Gallery to view and save generated images

### 📹 Video Calls
- Group video calling functionality
- Screen sharing capabilities
- Real-time communication

### 🏠 Smart Home Control
- **Lights**: Turn on/off, brightness control, color settings
- **Fans**: Speed control (on/off)
- **TV**: Power control, channel selection
- **Footlights**: Brightness and color control
- **Other Devices**: Extensible IoT device support

### 🎵 Music & Audio
- Play songs and music on demand
- Playlist management
- Audio control (volume, playback speed)
- Voice-activated music selection

### 🎤 Voice Commands
- Natural language voice input
- Voice-to-text conversion
- Voice-controlled device management

## Tech Stack

### Frontend
- **React.js** - UI framework
- **Tailwind CSS** - Styling
- **Socket.io** - Real-time communication
- **Web RTC** - Video calling
- **Axios** - API requests

### Backend
- **Node.js & Express.js** - Server framework
- **WebSocket** - Real-time messaging
- **MongoDB** - Database
- **JWT** - Authentication
- **dotenv** - Environment management

### AI & APIs
- **OpenAI API** - Chat and completions
- **DALL-E / Replicate** - Image generation
- **Twilio** - Video calling
- **Spotify API** - Music streaming
- **Home Assistant API** - IoT control

## Project Structure

```
A.I-Chat/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   ├── services/
│   └── server.js
├── .env.example
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB
- API Keys for: OpenAI, DALL-E, Twilio, Spotify

### Setup

1. Clone the repository
```bash
git clone https://github.com/jumpadebnath40-del/A.I-Chat.git
cd A.I-Chat
```

2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Add your API keys to .env
npm start
```

3. Setup Frontend
```bash
cd frontend
npm install
npm start
```

## Configuration

Create a `.env` file in the backend directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/ai-chat

# AI APIs
OPENAI_API_KEY=your_key_here
DALL_E_API_KEY=your_key_here

# Communication
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_token
TWILIO_PHONE=your_twilio_phone

# Music
SPOTIFY_CLIENT_ID=your_id
SPOTIFY_CLIENT_SECRET=your_secret

# Smart Home
HOME_ASSISTANT_URL=http://localhost:8123
HOME_ASSISTANT_TOKEN=your_token

# JWT
JWT_SECRET=your_secret_key
```

## API Endpoints

### Chat
- `POST /api/chat` - Send message and get AI response
- `GET /api/chat/history` - Get chat history

### Image Generation
- `POST /api/images/generate` - Generate image from prompt
- `GET /api/images` - Get user's generated images

### Calls
- `POST /api/calls/initiate` - Start a video call
- `GET /api/calls/active` - Get active calls

### Devices
- `POST /api/devices/control` - Control smart home devices
- `GET /api/devices` - List connected devices

### Music
- `POST /api/music/play` - Play a song
- `POST /api/music/playlist` - Create playlist

## Usage

### Chat with AI
```javascript
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: 'Hello AI!' })
});
```

### Generate Image
```javascript
const image = await fetch('/api/images/generate', {
  method: 'POST',
  body: JSON.stringify({ prompt: 'A sunset over mountains' })
});
```

### Control Smart Home Device
```javascript
const control = await fetch('/api/devices/control', {
  method: 'POST',
  body: JSON.stringify({ 
    device: 'light',
    action: 'turn_on',
    brightness: 80 
  })
});
```

## Future Enhancements
- [ ] Mobile app (React Native)
- [ ] Advanced AI models (GPT-4, Claude)
- [ ] More smart home integrations
- [ ] Blockchain-based user authentication
- [ ] AI-powered recommendations
- [ ] Custom AI training

## Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Open a Pull Request

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues and questions, please create an issue on GitHub.

---

**Built with ❤️ for the future of AI assistants**
