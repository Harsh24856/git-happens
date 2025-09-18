const express = require('express');
const router = express.Router();
const geminiService = require('../services/geminiService');
const { geminiRateLimit } = require('../middleware/rateLimiter');

// General post-delivery advice
router.post('/advice', geminiRateLimit, async (req, res) => {
  try {
    const { query, context } = req.body;
    
    if (!query || query.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Query is required' 
      });
    }

    if (query.length > 500) {
      return res.status(400).json({ 
        error: 'Query too long. Please keep it under 500 characters.' 
      });
    }

    const advice = await geminiService.getPostDeliveryAdvice(query, context);
    
    res.json({
      success: true,
      advice,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Post-delivery advice error:', error);
    res.status(500).json({ 
      error: 'Failed to get advice. Please try again later.' 
    });
  }
});

// Specific breastfeeding help
router.post('/breastfeeding', geminiRateLimit, async (req, res) => {
  try {
    const { issue, additionalInfo } = req.body;
    
    if (!issue || issue.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Breastfeeding issue description is required' 
      });
    }

    const advice = await geminiService.getBreastfeedingHelp(issue, additionalInfo);
    
    res.json({
      success: true,
      advice,
      category: 'breastfeeding',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Breastfeeding advice error:', error);
    res.status(500).json({ 
      error: 'Failed to get breastfeeding advice. Please try again later.' 
    });
  }
});

// Recovery tips
router.post('/recovery', geminiRateLimit, async (req, res) => {
  try {
    const { concern, daysPostDelivery } = req.body;
    
    if (!concern || concern.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Recovery concern is required' 
      });
    }

    const advice = await geminiService.getRecoveryTips(concern, daysPostDelivery);
    
    res.json({
      success: true,
      advice,
      category: 'recovery',
      daysPostDelivery,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Recovery advice error:', error);
    res.status(500).json({ 
      error: 'Failed to get recovery advice. Please try again later.' 
    });
  }
});

// Stretch mark advice
router.post('/stretch-marks', geminiRateLimit, async (req, res) => {
  try {
    const { concern } = req.body;
    
    if (!concern || concern.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Stretch mark concern is required' 
      });
    }

    const advice = await geminiService.getStretchMarkAdvice(concern);
    
    res.json({
      success: true,
      advice,
      category: 'stretch_marks',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Stretch mark advice error:', error);
    res.status(500).json({ 
      error: 'Failed to get stretch mark advice. Please try again later.' 
    });
  }
});

// Mental health support
router.post('/mental-health', geminiRateLimit, async (req, res) => {
  try {
    const { concern } = req.body;
    
    if (!concern || concern.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Mental health concern is required' 
      });
    }

    const advice = await geminiService.getMentalHealthSupport(concern);
    
    res.json({
      success: true,
      advice,
      category: 'mental_health',
      timestamp: new Date().toISOString(),
      disclaimer: 'If you are experiencing severe mental health issues, please contact a healthcare professional immediately.'
    });
  } catch (error) {
    console.error('Mental health advice error:', error);
    res.status(500).json({ 
      error: 'Failed to get mental health advice. Please try again later.' 
    });
  }
});

// Get advice categories/topics
router.get('/topics', (req, res) => {
  res.json({
    success: true,
    topics: [
      {
        category: 'breastfeeding',
        title: 'Breastfeeding Support',
        description: 'Get help with latching, milk supply, and feeding schedules',
        endpoint: '/breastfeeding'
      },
      {
        category: 'recovery',
        title: 'Post-Delivery Recovery',
        description: 'Tips for physical recovery and healing after childbirth',
        endpoint: '/recovery'
      },
      {
        category: 'stretch_marks',
        title: 'Stretch Mark Care',
        description: 'Advice on preventing and treating stretch marks',
        endpoint: '/stretch-marks'
      },
      {
        category: 'mental_health',
        title: 'Mental Health Support',
        description: 'Support for postpartum emotions and mental wellbeing',
        endpoint: '/mental-health'
      },
      {
        category: 'general',
        title: 'General Advice',
        description: 'Ask any post-delivery related question',
        endpoint: '/advice'
      }
    ]
  });
});

module.exports = router;