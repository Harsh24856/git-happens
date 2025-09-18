// Test script for Supabase Edge Functions
// Run with: node test-edge-functions.js

const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://apxppnxczfxamqvmvbmx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFweHBwbnhjemZ4YW1xdm12Ym14Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgyMTgxNzUsImV4cCI6MjA3Mzc5NDE3NX0.nJ9BYQ4kBUHtL0u-OC8UFDPjp7KtRCszVXwgNesWcMU'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testFunctions() {
  console.log('🧪 Testing Supabase Edge Functions...\n')

  try {
    // Test 1: Sign up a test user (or sign in if exists)
    console.log('1️⃣ Testing authentication...')
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: 'test@example.com',
      password: 'testpassword123'
    })

    if (authError && authError.message.includes('Invalid login credentials')) {
      // Try to sign up
      const { data: signupData, error: signupError } = await supabase.auth.signUp({
        email: 'test@example.com',
        password: 'testpassword123'
      })
      
      if (signupError) {
        console.log('❌ Auth failed:', signupError.message)
        return
      }
      console.log('✅ Test user created')
    } else if (authError) {
      console.log('❌ Auth failed:', authError.message)
      return
    } else {
      console.log('✅ Authentication successful')
    }

    // Get the session token
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      console.log('❌ No session found')
      return
    }

    const token = session.access_token
    console.log('✅ Got auth token\n')

    // Test 2: Maternal Health Function
    console.log('2️⃣ Testing Maternal Health Function...')
    
    // Test creating a record
    const maternalHealthResponse = await fetch(`${supabaseUrl}/functions/v1/maternal-health`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        age: 28,
        systolic_bp: 125,
        diastolic_bp: 82,
        bs: 6.2,
        body_temp: 98.7,
        heart_rate: 75,
        risk_level: 'low'
      })
    })

    if (maternalHealthResponse.ok) {
      const result = await maternalHealthResponse.json()
      console.log('✅ Maternal health record created:', result.data?.id)
    } else {
      const error = await maternalHealthResponse.text()
      console.log('❌ Maternal health function failed:', error)
    }

    // Test getting records
    const getRecordsResponse = await fetch(`${supabaseUrl}/functions/v1/maternal-health`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })

    if (getRecordsResponse.ok) {
      const records = await getRecordsResponse.json()
      console.log('✅ Retrieved records count:', records.data?.length || 0)
    } else {
      console.log('❌ Failed to get records')
    }

    console.log('')

    // Test 3: Post-Delivery Advice Function
    console.log('3️⃣ Testing Post-Delivery Advice Function...')
    
    // Test general advice
    const adviceResponse = await fetch(`${supabaseUrl}/functions/v1/post-delivery-advice/advice`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        query: 'How can I increase my milk supply while breastfeeding?',
        context: { category: 'breastfeeding' }
      })
    })

    if (adviceResponse.ok) {
      const advice = await adviceResponse.json()
      console.log('✅ Got AI advice (length):', advice.advice?.length || 0, 'characters')
    } else {
      const error = await adviceResponse.text()
      console.log('❌ Advice function failed:', error)
    }

    // Test topics endpoint
    const topicsResponse = await fetch(`${supabaseUrl}/functions/v1/post-delivery-advice/topics`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })

    if (topicsResponse.ok) {
      const topics = await topicsResponse.json()
      console.log('✅ Retrieved topics count:', topics.topics?.length || 0)
    } else {
      console.log('❌ Failed to get topics')
    }

    console.log('\n🎉 All tests completed!')

  } catch (error) {
    console.error('❌ Test failed:', error.message)
  }
}

// Run the tests
testFunctions()