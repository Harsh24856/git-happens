const express = require('express');
const router = express.Router();
const geminiLiveService = require('../services/geminiLiveService');
const websocketService = require('../services/websocketService');
const { geminiRateLimit } = require('../middleware/rateLimiter');

// Get WebSocket connection stats
router.get('/stats', async (req, res) => {
  try {
    const stats = websocketService.getStats();
    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ 
      error: 'Failed to get stats' 
    });
  }
});

// Get active sessions for a user (admin endpoint)
router.get('/sessions', async (req, res) => {
  try {
    const activeSessions = geminiLiveService.getActiveSessions();
    res.json({
      success: true,
      sessions: activeSessions
    });
  } catch (error) {
    console.error('Sessions error:', error);
    res.status(500).json({ 
      error: 'Failed to get sessions' 
    });
  }
});

// Get session info
router.get('/sessions/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const sessionInfo = geminiLiveService.getSessionInfo(sessionId);
    
    if (!sessionInfo) {
      return res.status(404).json({
        error: 'Session not found'
      });
    }

    res.json({
      success: true,
      session: sessionInfo
    });
  } catch (error) {
    console.error('Session info error:', error);
    res.status(500).json({ 
      error: 'Failed to get session info' 
    });
  }
});

// End a session (emergency endpoint)
router.delete('/sessions/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const ended = geminiLiveService.endSession(sessionId);
    
    if (!ended) {
      return res.status(404).json({
        error: 'Session not found or already ended'
      });
    }

    res.json({
      success: true,
      message: 'Session ended successfully'
    });
  } catch (error) {
    console.error('End session error:', error);
    res.status(500).json({ 
      error: 'Failed to end session' 
    });
  }
});

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      websocket: websocketService ? 'active' : 'inactive',
      geminiLive: geminiLiveService ? 'active' : 'inactive'
    }
  });
});

// Test endpoint for development
router.post('/test', geminiRateLimit, async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({
        error: 'Message is required'
      });
    }

    // This is a simple test endpoint that doesn't create a full session
    res.json({
      success: true,
      message: 'Test endpoint working',
      echo: message,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Test error:', error);
    res.status(500).json({ 
      error: 'Test failed' 
    });
  }
});

module.exports = router;