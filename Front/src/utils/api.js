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
}

export default new ApiService();