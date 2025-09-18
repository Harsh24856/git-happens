// Updated API utility for Supabase Edge Functions
// Replace your existing Front/src/utils/api.js with this content

import { supabase } from './supabase' // Assuming you have supabase client configured

const EDGE_FUNCTIONS_URL = 'https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1'

// Helper function to get auth headers
async function getAuthHeaders() {
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session) {
    throw new Error('User not authenticated')
  }

  return {
    'Authorization': `Bearer ${session.access_token}`,
    'Content-Type': 'application/json'
  }
}

// Helper function to make authenticated requests
async function makeRequest(endpoint, options = {}) {
  const headers = await getAuthHeaders()
  
  const response = await fetch(`${EDGE_FUNCTIONS_URL}${endpoint}`, {
    ...options,
    headers: {
      ...headers,
      ...options.headers
    }
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`API Error: ${response.status} - ${error}`)
  }

  return response.json()
}

// Maternal Health API
export const maternalHealthAPI = {
  // Create a new maternal health record
  async createRecord(recordData) {
    return makeRequest('/maternal-health', {
      method: 'POST',
      body: JSON.stringify(recordData)
    })
  },

  // Get user's maternal health records
  async getRecords(limit = 50, offset = 0) {
    return makeRequest(`/maternal-health?limit=${limit}&offset=${offset}`, {
      method: 'GET'
    })
  },

  // Get a specific record by ID
  async getRecord(id) {
    return makeRequest(`/maternal-health?id=${id}`, {
      method: 'GET'
    })
  },

  // Update a maternal health record
  async updateRecord(id, updates) {
    return makeRequest(`/maternal-health?id=${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    })
  },

  // Delete a maternal health record
  async deleteRecord(id) {
    return makeRequest(`/maternal-health?id=${id}`, {
      method: 'DELETE'
    })
  },

  // Get user statistics
  async getStats() {
    return makeRequest('/maternal-health/stats', {
      method: 'GET'
    })
  }
}

// Post-Delivery Advice API
export const postDeliveryAPI = {
  // Get general advice
  async getAdvice(query, context = {}) {
    return makeRequest('/post-delivery-advice/advice', {
      method: 'POST',
      body: JSON.stringify({ query, context })
    })
  },

  // Get breastfeeding help
  async getBreastfeedingHelp(issue, additionalInfo = '') {
    return makeRequest('/post-delivery-advice/breastfeeding', {
      method: 'POST',
      body: JSON.stringify({ issue, additionalInfo })
    })
  },

  // Get recovery tips
  async getRecoveryTips(concern, daysPostDelivery = null) {
    return makeRequest('/post-delivery-advice/recovery', {
      method: 'POST',
      body: JSON.stringify({ concern, daysPostDelivery })
    })
  },

  // Get stretch mark advice
  async getStretchMarkAdvice(concern) {
    return makeRequest('/post-delivery-advice/stretch-marks', {
      method: 'POST',
      body: JSON.stringify({ concern })
    })
  },

  // Get mental health support
  async getMentalHealthSupport(concern) {
    return makeRequest('/post-delivery-advice/mental-health', {
      method: 'POST',
      body: JSON.stringify({ concern })
    })
  },

  // Get available topics
  async getTopics() {
    return makeRequest('/post-delivery-advice/topics', {
      method: 'GET'
    })
  }
}

// Legacy API compatibility (if you want to keep the same interface)
export const api = {
  // Maternal health endpoints
  post: async (endpoint, data) => {
    if (endpoint.includes('maternal-health')) {
      return maternalHealthAPI.createRecord(data)
    }
    if (endpoint.includes('post-delivery')) {
      // Determine which advice endpoint based on the data
      if (data.issue) return postDeliveryAPI.getBreastfeedingHelp(data.issue, data.additionalInfo)
      if (data.concern && endpoint.includes('recovery')) return postDeliveryAPI.getRecoveryTips(data.concern, data.daysPostDelivery)
      if (data.concern && endpoint.includes('stretch-marks')) return postDeliveryAPI.getStretchMarkAdvice(data.concern)
      if (data.concern && endpoint.includes('mental-health')) return postDeliveryAPI.getMentalHealthSupport(data.concern)
      return postDeliveryAPI.getAdvice(data.query, data.context)
    }
  },

  get: async (endpoint) => {
    if (endpoint.includes('maternal-health/records')) {
      return maternalHealthAPI.getRecords()
    }
    if (endpoint.includes('maternal-health/stats')) {
      return maternalHealthAPI.getStats()
    }
    if (endpoint.includes('post-delivery/topics')) {
      return postDeliveryAPI.getTopics()
    }
  }
}

// Export individual APIs for more specific use
export default {
  maternalHealthAPI,
  postDeliveryAPI,
  api // Legacy compatibility
}