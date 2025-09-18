const express = require('express');
const router = express.Router();
const { supabase } = require('../db');

// Create a new maternal health record
router.post('/records', async (req, res) => {
  try {
    const { 
      age, 
      systolic_bp, 
      diastolic_bp, 
      bs, 
      body_temp, 
      heart_rate,
      risk_level 
    } = req.body;
    
    // Validate required fields
    if (!age || !systolic_bp || !diastolic_bp) {
      return res.status(400).json({ 
        error: 'Missing required fields: age, systolic_bp, diastolic_bp' 
      });
    }

    const { data, error } = await supabase
      .from('maternal_health_records')
      .insert([
        {
          user_id: req.user?.id || 'anonymous', // Handle case where user auth isn't set up yet
          age: parseInt(age),
          systolic_bp: parseInt(systolic_bp),
          diastolic_bp: parseInt(diastolic_bp),
          bs: parseFloat(bs) || null,
          body_temp: parseFloat(body_temp) || null,
          heart_rate: parseInt(heart_rate) || null,
          risk_level: risk_level || 'unknown'
        }
      ])
      .select();

    if (error) {
      console.error('Supabase error:', error);
      throw error;
    }

    res.json({ 
      success: true, 
      data: data[0],
      message: 'Maternal health record created successfully' 
    });
  } catch (error) {
    console.error('Error creating maternal health record:', error);
    res.status(500).json({ 
      error: 'Failed to create record',
      details: error.message 
    });
  }
});

// Get user's maternal health records
router.get('/records', async (req, res) => {
  try {
    const userId = req.user?.id || 'anonymous';
    const limit = parseInt(req.query.limit) || 50;
    const offset = parseInt(req.query.offset) || 0;

    const { data, error } = await supabase
      .from('maternal_health_records')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error('Supabase error:', error);
      throw error;
    }

    res.json({ 
      success: true, 
      data,
      count: data.length,
      message: 'Records retrieved successfully' 
    });
  } catch (error) {
    console.error('Error fetching maternal health records:', error);
    res.status(500).json({ 
      error: 'Failed to fetch records',
      details: error.message 
    });
  }
});

// Get a specific record by ID
router.get('/records/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id || 'anonymous';

    const { data, error } = await supabase
      .from('maternal_health_records')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ 
          error: 'Record not found' 
        });
      }
      throw error;
    }

    res.json({ 
      success: true, 
      data,
      message: 'Record retrieved successfully' 
    });
  } catch (error) {
    console.error('Error fetching maternal health record:', error);
    res.status(500).json({ 
      error: 'Failed to fetch record',
      details: error.message 
    });
  }
});

// Update a maternal health record
router.put('/records/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id || 'anonymous';
    const updates = req.body;

    // Remove fields that shouldn't be updated
    delete updates.id;
    delete updates.user_id;
    delete updates.created_at;
    
    // Add updated_at timestamp
    updates.updated_at = new Date().toISOString();

    const { data, error } = await supabase
      .from('maternal_health_records')
      .update(updates)
      .eq('id', id)
      .eq('user_id', userId)
      .select();

    if (error) throw error;

    if (data.length === 0) {
      return res.status(404).json({ 
        error: 'Record not found or access denied' 
      });
    }

    res.json({ 
      success: true, 
      data: data[0],
      message: 'Record updated successfully' 
    });
  } catch (error) {
    console.error('Error updating maternal health record:', error);
    res.status(500).json({ 
      error: 'Failed to update record',
      details: error.message 
    });
  }
});

// Delete a maternal health record
router.delete('/records/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id || 'anonymous';

    const { data, error } = await supabase
      .from('maternal_health_records')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)
      .select();

    if (error) throw error;

    if (data.length === 0) {
      return res.status(404).json({ 
        error: 'Record not found or access denied' 
      });
    }

    res.json({ 
      success: true,
      message: 'Record deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting maternal health record:', error);
    res.status(500).json({ 
      error: 'Failed to delete record',
      details: error.message 
    });
  }
});

// Get statistics/summary
router.get('/stats', async (req, res) => {
  try {
    const userId = req.user?.id || 'anonymous';

    const { data, error } = await supabase
      .from('maternal_health_records')
      .select('risk_level, systolic_bp, diastolic_bp, heart_rate')
      .eq('user_id', userId);

    if (error) throw error;

    // Calculate basic statistics
    const stats = {
      total_records: data.length,
      risk_distribution: {},
      avg_systolic_bp: 0,
      avg_diastolic_bp: 0,
      avg_heart_rate: 0
    };

    if (data.length > 0) {
      // Risk level distribution
      data.forEach(record => {
        const risk = record.risk_level || 'unknown';
        stats.risk_distribution[risk] = (stats.risk_distribution[risk] || 0) + 1;
      });

      // Calculate averages
      const validSystolic = data.filter(r => r.systolic_bp).map(r => r.systolic_bp);
      const validDiastolic = data.filter(r => r.diastolic_bp).map(r => r.diastolic_bp);
      const validHeartRate = data.filter(r => r.heart_rate).map(r => r.heart_rate);

      if (validSystolic.length > 0) {
        stats.avg_systolic_bp = Math.round(validSystolic.reduce((a, b) => a + b, 0) / validSystolic.length);
      }
      if (validDiastolic.length > 0) {
        stats.avg_diastolic_bp = Math.round(validDiastolic.reduce((a, b) => a + b, 0) / validDiastolic.length);
      }
      if (validHeartRate.length > 0) {
        stats.avg_heart_rate = Math.round(validHeartRate.reduce((a, b) => a + b, 0) / validHeartRate.length);
      }
    }

    res.json({ 
      success: true, 
      data: stats,
      message: 'Statistics retrieved successfully' 
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({ 
      error: 'Failed to fetch statistics',
      details: error.message 
    });
  }
});

module.exports = router;