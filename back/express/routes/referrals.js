const express = require('express');
const router = express.Router();
const { supabase } = require('../db');

// Create a new referral
router.post('/create', async (req, res) => {
  try {
    const {
      patientId,
      patientName,
      riskScore,
      hospitalType,
      urgencyLevel,
      notes,
      contactPreference,
      referredBy
    } = req.body;

    // Validate required fields
    if (!patientId || !hospitalType || !urgencyLevel || !referredBy) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: patientId, hospitalType, urgencyLevel, referredBy'
      });
    }

    // Insert referral into database
    const { data, error } = await supabase
      .from('referrals')
      .insert([{
        patient_id: patientId,
        patient_name: patientName,
        risk_score: riskScore,
        hospital_type: hospitalType,
        urgency_level: urgencyLevel,
        notes: notes,
        contact_preference: contactPreference,
        referred_by: referredBy,
        status: 'pending',
        created_at: new Date().toISOString()
      }])
      .select();

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to create referral'
      });
    }

    // Simulate notification to hospital/partner
    const notificationResult = await sendReferralNotification({
      referralId: data[0].id,
      hospitalType,
      urgencyLevel,
      patientName,
      contactPreference,
      notes
    });

    res.json({
      success: true,
      referral: data[0],
      notification: notificationResult,
      message: 'Referral created successfully'
    });

  } catch (error) {
    console.error('Error creating referral:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get referrals for a user (field worker/supervisor)
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { status, limit = 50 } = req.query;

    let query = supabase
      .from('referrals')
      .select('*')
      .eq('referred_by', userId)
      .order('created_at', { ascending: false })
      .limit(parseInt(limit));

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch referrals'
      });
    }

    res.json({
      success: true,
      referrals: data,
      count: data.length
    });

  } catch (error) {
    console.error('Error fetching referrals:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Update referral status
router.patch('/:referralId/status', async (req, res) => {
  try {
    const { referralId } = req.params;
    const { status, hospitalResponse, scheduledDate } = req.body;

    const updateData = {
      status,
      updated_at: new Date().toISOString()
    };

    if (hospitalResponse) {
      updateData.hospital_response = hospitalResponse;
    }

    if (scheduledDate) {
      updateData.scheduled_date = scheduledDate;
    }

    const { data, error } = await supabase
      .from('referrals')
      .update(updateData)
      .eq('id', referralId)
      .select();

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to update referral status'
      });
    }

    if (data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Referral not found'
      });
    }

    res.json({
      success: true,
      referral: data[0],
      message: 'Referral status updated successfully'
    });

  } catch (error) {
    console.error('Error updating referral:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get nearby hospitals/facilities
router.get('/hospitals/nearby', async (req, res) => {
  try {
    const { latitude, longitude, type, radius = 10 } = req.query;

    // Mock data for nearby hospitals
    // In a real implementation, this would query a hospitals database or external API
    const mockHospitals = [
      {
        id: 1,
        name: "District Government Hospital",
        type: "government",
        address: "Main Road, District Center",
        phone: "+91-11-12345678",
        distance: 2.5,
        specialties: ["Obstetrics", "Gynecology", "Emergency"],
        availability: "24/7",
        beds_available: 15
      },
      {
        id: 2,
        name: "Community Health Center",
        type: "community",
        address: "Village Road, Block Office",
        phone: "+91-11-87654321",
        distance: 1.8,
        specialties: ["Primary Care", "Maternal Health"],
        availability: "8 AM - 8 PM",
        beds_available: 5
      },
      {
        id: 3,
        name: "NGO Partner Clinic",
        type: "partner",
        address: "NGO Complex, Sector 15",
        phone: "+91-11-11223344",
        distance: 3.2,
        specialties: ["Maternal Health", "Child Care"],
        availability: "9 AM - 6 PM",
        beds_available: 8
      },
      {
        id: 4,
        name: "Private Maternity Hospital",
        type: "private",
        address: "Medical Complex, City Center",
        phone: "+91-11-99887766",
        distance: 4.1,
        specialties: ["Obstetrics", "Gynecology", "NICU"],
        availability: "24/7",
        beds_available: 25
      }
    ];

    // Filter by type if specified
    let filteredHospitals = mockHospitals;
    if (type) {
      filteredHospitals = mockHospitals.filter(h => h.type === type);
    }

    // Filter by radius
    filteredHospitals = filteredHospitals.filter(h => h.distance <= parseFloat(radius));

    // Sort by distance
    filteredHospitals.sort((a, b) => a.distance - b.distance);

    res.json({
      success: true,
      hospitals: filteredHospitals,
      count: filteredHospitals.length,
      searchParams: { latitude, longitude, type, radius }
    });

  } catch (error) {
    console.error('Error fetching nearby hospitals:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Simulate sending notification to hospital/partner
async function sendReferralNotification(referralData) {
  const { referralId, hospitalType, urgencyLevel, patientName, contactPreference, notes } = referralData;

  // Mock notification logic
  // In a real implementation, this would integrate with SMS, WhatsApp, email services
  const notificationMethods = {
    phone: 'Phone call scheduled',
    sms: 'SMS sent to hospital',
    whatsapp: 'WhatsApp message sent',
    email: 'Email notification sent'
  };

  const urgencyMessages = {
    urgent: 'URGENT: Immediate attention required',
    priority: 'PRIORITY: Attention needed within 24 hours',
    routine: 'ROUTINE: Schedule within 1 week'
  };

  return {
    method: notificationMethods[contactPreference] || 'Default notification',
    urgency: urgencyMessages[urgencyLevel] || 'Standard priority',
    message: `New referral for ${patientName}. ${notes ? 'Notes: ' + notes : ''}`,
    timestamp: new Date().toISOString(),
    status: 'sent'
  };
}

module.exports = router;