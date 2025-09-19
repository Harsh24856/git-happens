import { supabase } from '../lib/supabase';

// 🚀 SERVERLESS BACKEND - No Express server needed!
// All API calls now go to Supabase Edge Functions (global CDN)
const API_BASE_URL = 'https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async getAuthHeaders() {
    const { data: { session } } = await supabase.auth.getSession();
    return {
      'Content-Type': 'application/json',
      ...(session?.access_token && { 'Authorization': `Bearer ${session.access_token}` })
    };
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = await this.getAuthHeaders();
    const config = {
      headers,
      ...options
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Post-delivery advice methods (Updated for Supabase Edge Functions)
  async getAdviceTopics() {
    return this.request('/post-delivery-advice/topics');
  }

  async getGeneralAdvice(query, context = {}) {
    return this.request('/post-delivery-advice/advice', {
      method: 'POST',
      body: JSON.stringify({ query, context })
    });
  }

  async getBreastfeedingAdvice(issue, additionalInfo = '') {
    return this.request('/post-delivery-advice/breastfeeding', {
      method: 'POST',
      body: JSON.stringify({ issue, additionalInfo })
    });
  }

  async getRecoveryAdvice(concern, daysPostDelivery = null) {
    return this.request('/post-delivery-advice/recovery', {
      method: 'POST',
      body: JSON.stringify({ concern, daysPostDelivery })
    });
  }

  async getStretchMarkAdvice(concern) {
    return this.request('/post-delivery-advice/stretch-marks', {
      method: 'POST',
      body: JSON.stringify({ concern })
    });
  }

  async getMentalHealthAdvice(concern) {
    return this.request('/post-delivery-advice/mental-health', {
      method: 'POST',
      body: JSON.stringify({ concern })
    });
  }

  // Maternal health methods (New Edge Function endpoints)
  async createHealthRecord(recordData) {
    return this.request('/maternal-health', {
      method: 'POST',
      body: JSON.stringify(recordData)
    });
  }

  async getHealthRecords(limit = 50, offset = 0) {
    return this.request(`/maternal-health?limit=${limit}&offset=${offset}`);
  }

  async getHealthRecord(id) {
    return this.request(`/maternal-health?id=${id}`);
  }

  async updateHealthRecord(id, updates) {
    return this.request(`/maternal-health?id=${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  }

  async deleteHealthRecord(id) {
    return this.request(`/maternal-health?id=${id}`, {
      method: 'DELETE'
    });
  }

  async getHealthStats() {
    return this.request('/maternal-health/stats');
  }

  // Pre-pregnancy methods (New Edge Function endpoints)
  async createPregnancyRecord(recordData) {
    return this.request('/pre-pregnancy', {
      method: 'POST',
      body: JSON.stringify(recordData)
    });
  }

  async getPregnancyRecords(limit = 50, offset = 0) {
    return this.request(`/pre-pregnancy?limit=${limit}&offset=${offset}`);
  }

  async getPregnancyRecord(id) {
    return this.request(`/pre-pregnancy?id=${id}`);
  }

  async updatePregnancyRecord(id, updates) {
    return this.request(`/pre-pregnancy?id=${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  }

  async deletePregnancyRecord(id) {
    return this.request(`/pre-pregnancy?id=${id}`, {
      method: 'DELETE'
    });
  }

  // Pregnancy tracking methods (SIMULATED)
  async createPregnancyTracking(trackingData) {
    // 🔄 SIMULATED - Replace with real database integration later
    console.log('📊 Simulating pregnancy tracking creation:', trackingData);
    
    const mockData = {
      id: Date.now(),
      ...trackingData,
      created_at: new Date().toISOString()
    };
    
    return { success: true, data: mockData };
  }

  async getPregnancyTracking() {
    // 🔄 SIMULATED - Replace with real database integration later
    console.log('📊 Simulating pregnancy tracking fetch');
    
    const mockData = {
      id: 'mock-pregnancy-1',
      last_menstrual_period: '2024-01-01',
      due_date: '2024-10-08',
      is_active: true,
      pregnancy_type: 'singleton'
    };
    
    return { success: true, data: mockData };
  }

  // Community methods (SIMULATED)
  async getCommunityPosts(groupId = null, limit = 20) {
    // 🔄 SIMULATED - Replace with real database integration later
    console.log('📊 Simulating community posts fetch for group:', groupId);
    
    const mockPosts = [
      {
        id: 1,
        content: "Just had my 20-week ultrasound and found out we're having a girl! So excited!",
        created_at: "2024-01-15T10:30:00Z",
        likes_count: 24,
        comments_count: 8,
        profiles: { full_name: "Sarah M.", avatar_url: null },
        community_groups: { name: "Second Trimester", color: "purple" }
      }
    ];
    
    return { success: true, data: mockPosts };
  }

  async createCommunityPost(postData) {
    // 🔄 SIMULATED - Replace with real database integration later
    console.log('📊 Simulating community post creation:', postData);
    
    const mockPost = {
      id: Date.now(),
      ...postData,
      created_at: new Date().toISOString(),
      likes_count: 0,
      comments_count: 0
    };
    
    return { success: true, data: mockPost };
  }

  async getCommunityGroups() {
    // 🔄 SIMULATED - Replace with real database integration later
    console.log('📊 Simulating community groups fetch');
    
    const mockGroups = [
      { id: 1, name: "First Trimester", description: "Support for weeks 1-12", member_count: 1247, color: "green" },
      { id: 2, name: "Second Trimester", description: "Weeks 13-27 journey", member_count: 892, color: "purple" }
    ];
    
    return { success: true, data: mockGroups };
  }

  async joinCommunityGroup(groupId) {
    // 🔄 SIMULATED - Replace with real database integration later
    console.log('📊 Simulating group join for group:', groupId);
    
    return { success: true };
  }

  // Health measurements methods
  async addHealthMeasurement(measurementData) {
    const { data, error } = await supabase
      .from('health_measurements')
      .insert([measurementData])
      .select();
    
    if (error) throw error;
    return { success: true, data: data[0] };
  }

  async getHealthMeasurements(type = null, limit = 50) {
    let query = supabase
      .from('health_measurements')
      .select('*')
      .order('measured_at', { ascending: false })
      .limit(limit);

    if (type) {
      query = query.eq('measurement_type', type);
    }

    const { data, error } = await query;
    if (error) throw error;
    return { success: true, data };
  }

  // Symptoms tracking methods
  async addSymptom(symptomData) {
    const { data, error } = await supabase
      .from('pregnancy_symptoms')
      .insert([symptomData])
      .select();
    
    if (error) throw error;
    return { success: true, data: data[0] };
  }

  async getSymptoms(limit = 50) {
    const { data, error } = await supabase
      .from('pregnancy_symptoms')
      .select('*')
      .order('logged_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return { success: true, data };
  }

  // Appointments methods
  async createAppointment(appointmentData) {
    const { data, error } = await supabase
      .from('appointments')
      .insert([appointmentData])
      .select();
    
    if (error) throw error;
    return { success: true, data: data[0] };
  }

  async getAppointments(status = null) {
    let query = supabase
      .from('appointments')
      .select('*')
      .order('appointment_date', { ascending: true });

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;
    if (error) throw error;
    return { success: true, data };
  }

  async updateAppointment(id, updates) {
    const { data, error } = await supabase
      .from('appointments')
      .update(updates)
      .eq('id', id)
      .select();
    
    if (error) throw error;
    return { success: true, data: data[0] };
  }

  // Emergency contacts methods
  async addEmergencyContact(contactData) {
    const { data, error } = await supabase
      .from('emergency_contacts')
      .insert([contactData])
      .select();
    
    if (error) throw error;
    return { success: true, data: data[0] };
  }

  async getEmergencyContacts() {
    const { data, error } = await supabase
      .from('emergency_contacts')
      .select('*')
      .order('is_primary', { ascending: false });
    
    if (error) throw error;
    return { success: true, data };
  }

  // Health articles methods
  async getHealthArticles(category = null, featured = false) {
    let query = supabase
      .from('health_articles')
      .select('*')
      .order('created_at', { ascending: false });

    if (category) {
      query = query.eq('category', category);
    }

    if (featured) {
      query = query.eq('is_featured', true);
    }

    const { data, error } = await query;
    if (error) throw error;
    return { success: true, data };
  }

  async getHealthArticle(id) {
    const { data, error } = await supabase
      .from('health_articles')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return { success: true, data };
  }

  // Baby milestones methods
  async getBabyMilestones() {
    const { data, error } = await supabase
      .from('baby_milestones')
      .select('*')
      .order('week', { ascending: true });
    
    if (error) throw error;
    return { success: true, data };
  }

  async getMilestoneByWeek(week) {
    const { data, error } = await supabase
      .from('baby_milestones')
      .select('*')
      .eq('week', week)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return { success: true, data };
  }

  // Referral Management Methods
  async createReferral(referralData) {
    const { data, error } = await supabase
      .from('referrals')
      .insert([referralData])
      .select();
    
    if (error) throw error;
    return { success: true, data: data[0] };
  }

  async getUserReferrals(userId, status = null) {
    let query = supabase
      .from('referrals')
      .select('*')
      .eq('referred_by', userId)
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;
    if (error) throw error;
    return { success: true, data };
  }

  async updateReferralStatus(referralId, statusData) {
    const { data, error } = await supabase
      .from('referrals')
      .update({
        ...statusData,
        updated_at: new Date().toISOString()
      })
      .eq('id', referralId)
      .select();
    
    if (error) throw error;
    return { success: true, data: data[0] };
  }

  async getNearbyHospitals(latitude = null, longitude = null, type = null, radius = 10) {
    let query = supabase
      .from('healthcare_facilities')
      .select('*')
      .eq('is_active', true)
      .order('name', { ascending: true });

    if (type) {
      query = query.eq('type', type);
    }

    const { data, error } = await query;
    if (error) throw error;

    // In a real implementation, you would filter by distance using PostGIS
    // For now, we'll return all facilities and simulate distance
    const facilitiesWithDistance = data.map(facility => ({
      ...facility,
      distance: Math.random() * 10 + 1 // Simulate distance 1-11 km
    })).sort((a, b) => a.distance - b.distance);

    return { 
      success: true, 
      data: facilitiesWithDistance.filter(f => f.distance <= radius)
    };
  }

  async getHealthcareFacilities(type = null) {
    let query = supabase
      .from('healthcare_facilities')
      .select('*')
      .eq('is_active', true)
      .order('name', { ascending: true });

    if (type) {
      query = query.eq('type', type);
    }

    const { data, error } = await query;
    if (error) throw error;
    return { success: true, data };
  }
}

export default new ApiService();