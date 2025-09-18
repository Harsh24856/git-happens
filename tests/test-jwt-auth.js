// Test JWT authentication specifically
// Run with: node test-jwt-auth.js

const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://apxppnxczfxamqvmvbmx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFweHBwbnhjemZ4YW1xdm12Ym14Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgyMTgxNzUsImV4cCI6MjA3Mzc5NDE3NX0.nJ9BYQ4kBUHtL0u-OC8UFDPjp7KtRCszVXwgNesWcMU'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testJWTAuth() {
  console.log('🔐 Testing JWT Authentication...\n')

  try {
    // Test 1: Check current session
    console.log('1️⃣ Checking current session...')
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()
    
    if (session) {
      console.log('✅ Active session found')
      console.log('👤 User:', session.user.email)
      console.log('🔑 JWT Token length:', session.access_token.length)
      console.log('⏰ Expires at:', new Date(session.expires_at * 1000).toLocaleString())
    } else {
      console.log('ℹ️  No active session')
    }

    // Test 2: Try to sign up with a simple email
    console.log('\n2️⃣ Testing user signup...')
    const testEmail = 'test@test.com'
    const testPassword = 'password123'
    
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email: testEmail,
      password: testPassword,
      options: {
        data: {
          full_name: 'Test User'
        }
      }
    })

    if (signUpError) {
      if (signUpError.message.includes('already registered')) {
        console.log('ℹ️  User already exists, trying sign in...')
        
        // Try sign in
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email: testEmail,
          password: testPassword
        })
        
        if (signInError) {
          console.log('❌ Sign in failed:', signInError.message)
          
          // Check if it's a confirmation issue
          if (signInError.message.includes('confirmation')) {
            console.log('📧 Email confirmation may be required')
            console.log('💡 Try disabling email confirmations in dashboard')
          }
        } else {
          console.log('✅ Sign in successful!')
          console.log('👤 User ID:', signInData.user.id)
          console.log('📧 Email:', signInData.user.email)
          console.log('🔑 JWT Token:', signInData.session.access_token.substring(0, 50) + '...')
          
          // Test authenticated request
          await testAuthenticatedRequest(signInData.session.access_token)
        }
      } else {
        console.log('❌ Signup failed:', signUpError.message)
        
        // Provide specific guidance based on error
        if (signUpError.message.includes('Invalid email')) {
          console.log('💡 Try using a valid email format like user@example.com')
        } else if (signUpError.message.includes('Password')) {
          console.log('💡 Password should be at least 6 characters')
        } else if (signUpError.message.includes('Database error')) {
          console.log('💡 Check if the profiles table trigger is working')
        }
      }
    } else {
      console.log('✅ Signup successful!')
      console.log('👤 User ID:', signUpData.user?.id)
      console.log('📧 Email:', signUpData.user?.email)
      
      if (signUpData.session) {
        console.log('🔑 JWT Token:', signUpData.session.access_token.substring(0, 50) + '...')
        await testAuthenticatedRequest(signUpData.session.access_token)
      } else {
        console.log('📧 Check email for confirmation link')
      }
    }

    // Test 3: Test Edge Function with authentication
    console.log('\n3️⃣ Testing Edge Functions with auth...')
    
    const { data: { session: currentSession } } = await supabase.auth.getSession()
    
    if (currentSession) {
      const response = await fetch(`${supabaseUrl}/functions/v1/post-delivery-advice/topics`, {
        headers: {
          'Authorization': `Bearer ${currentSession.access_token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (response.ok) {
        const topics = await response.json()
        console.log('✅ Edge Functions working with auth!')
        console.log('📋 Topics loaded:', topics.topics?.length || 0)
      } else {
        console.log('❌ Edge Functions auth failed:', response.status, response.statusText)
      }
    } else {
      console.log('⚠️  No session available for Edge Function test')
    }

  } catch (error) {
    console.error('❌ JWT test failed:', error.message)
  }
}

async function testAuthenticatedRequest(token) {
  console.log('\n🔒 Testing authenticated database request...')
  
  try {
    // Create a temporary supabase client with the token
    const authenticatedSupabase = createClient(supabaseUrl, supabaseKey, {
      global: {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    })
    
    // Try to insert a health record
    const { data, error } = await authenticatedSupabase
      .from('maternal_health_records')
      .insert([
        {
          age: 25,
          systolic_bp: 120,
          diastolic_bp: 80,
          heart_rate: 72,
          risk_level: 'low'
        }
      ])
      .select()

    if (error) {
      console.log('❌ Authenticated request failed:', error.message)
    } else {
      console.log('✅ Authenticated request successful!')
      console.log('📝 Created record ID:', data[0]?.id)
    }
  } catch (error) {
    console.log('❌ Authenticated request error:', error.message)
  }
}

// Run the test
testJWTAuth()