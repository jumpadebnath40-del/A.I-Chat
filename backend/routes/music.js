const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const SpotifyWebApi = require('spotify-web-api-node');

const spotifyApi = new SpotifyWebApi({
  clientId: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET
});

// Search songs
router.get('/search', auth, async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: 'Search query required' });
    }

    // Set access token (in production, you'd manage OAuth tokens)
    const credentials = await spotifyApi.clientCredentialsFlow();
    spotifyApi.setAccessToken(credentials.body.access_token);

    const results = await spotifyApi.searchTracks(query, { limit: 20 });

    res.json(results.body.tracks.items.map(track => ({
      id: track.id,
      name: track.name,
      artist: track.artists[0].name,
      album: track.album.name,
      imageUrl: track.album.images[0]?.url,
      uri: track.uri
    })));

  } catch (error) {
    console.error('Music search error:', error);
    res.status(500).json({ error: 'Failed to search songs' });
  }
});

// Play song
router.post('/play', auth, async (req, res) => {
  try {
    const { trackId } = req.body;

    if (!trackId) {
      return res.status(400).json({ error: 'Track ID required' });
    }

    // In a real app, you'd integrate with Spotify's Web Playback SDK
    res.json({
      message: 'Playing track',
      trackId,
      status: 'playing'
    });

  } catch (error) {
    res.status(500).json({ error: 'Failed to play song' });
  }
});

// Create playlist
router.post('/playlist', auth, async (req, res) => {
  try {
    const { name, trackIds } = req.body;

    if (!name || !trackIds) {
      return res.status(400).json({ error: 'Name and trackIds required' });
    }

    res.json({
      playlistId: `playlist_${Date.now()}`,
      name,
      tracks: trackIds,
      createdAt: new Date()
    });

  } catch (error) {
    res.status(500).json({ error: 'Failed to create playlist' });
  }
});

// Get recommendations
router.get('/recommendations', auth, async (req, res) => {
  try {
    const { genre } = req.query;

    const credentials = await spotifyApi.clientCredentialsFlow();
    spotifyApi.setAccessToken(credentials.body.access_token);

    const recommendations = await spotifyApi.getRecommendations({
      seed_genres: [genre || 'pop'],
      limit: 10
    });

    res.json(recommendations.body.tracks.map(track => ({
      id: track.id,
      name: track.name,
      artist: track.artists[0].name,
      imageUrl: track.album.images[0]?.url
    })));

  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({ error: 'Failed to get recommendations' });
  }
});

module.exports = router;
