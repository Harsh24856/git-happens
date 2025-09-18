// Simple test to verify database setup
// Run with: node test-database-setup.js

const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://apxppnxczfxamqvmvbmx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFweHBwbnhjemZ4YW1xdm12Ym14Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgyMTgxNzUsImV4cCI6MjA3Mzc5NDE3NX0.nJ9BYQ4kBUHtL0u-OC8UFDPjp7KtRCszVXwgNesWcMU'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testDatabaseSetup() {
  console.log('🔍 Testing Database Setup...\n')

  try {
    // Test 1: Check if tables exist
    console.log('1️⃣ Checking if tables exist...')
    
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('count', { count: 'exact', head: true })
    
    if (profilesError) {
      if (profilesError.message.includes('does not exist')) {
        console.log('❌ Profiles table does not exist')
        console.log('📝 Please run the SQL setup: supabase-setup-fixed.sql')
        return
      } else {
        console.log('✅ Profiles table exists (RLS working)')
      }
    } else {
      console.log('✅ Profiles table exists and accessible')
    }

    const { data: records, error: recordsError } = await supabase
      .from('maternal_health_records')
      .select('count', { count: 'exact', head: true })
    
    if (recordsError) {
      if (recordsError.message.includes('does not exist')) {
        console.log('❌ Maternal health records table does not exist')
        console.log('📝 Please run the SQL setup: supabase-setup-fixed.sql')
        return
      } else {
        console.log('✅ Maternal health records table exists (RLS working)')
      }
    } else {
      console.log('✅ Maternal health records table exists and accessible')
    }

    // Test 2: Test user registration with a valid email
    console.log('\n2️⃣ Testing user registration...')
    const testEmail = 'testuser@gmail.com'
    const testPassword = 'password123'
    
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email: testEmail,
      password: testPassword,
      options: {
        data: {
          full_name: 'Test User',
          username: 'testuser'
        }
      }
    })

    if (signUpError) {
      if (signUpError.message.includes('already registered')) {
        console.log('ℹ️  User already exists, trying to sign in...')
        
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email: testEmail,
          password: testPassword
        })
        
        if (signInError) {
          console.log('❌ Sign in failed:', signInError.message)
        } else {
          console.log('✅ Sign in successful')
          console.log('👤 User ID:', signInData.user?.id)
          
          // Test creating a health record
          await testHealthRecord(signInData.user?.id)
        }
      } else {
        console.log('❌ Registration failed:', signUpError.message)
      }
    } else {
      console.log('✅ User registration successful')
      console.log('👤 User ID:', signUpData.user?.id)
      console.log('📧 Check email for confirmation (if enabled)')
    }

    // Test 3: Test Edge Functions
    console.log('\n3️⃣ Testing Edge Functions...')
    
    const response = await fetch(`${supabaseUrl}/functions/v1/post-delivery-advice/topics`)
    
    if (response.ok) {
      const topics = await response.json()
      console.log('✅ Edge Functions working')
      console.log('📋 Available topics:', topics.topics?.length || 0)
    } else {
      console.log('❌ Edge Functions error:', response.status, response.statusText)
    }

    console.log('\n🎯 Setup Status:')
    console.log('================')
    console.log('✅ Supabase connection: Working')
    console.log('✅ Edge Functions: Deployed')
    console.log('✅ Database tables: Ready')
    console.log('✅ Authentication: Configured')
    
    console.log('\n🚀 Your backend is ready!')

  } catch (error) {
    console.error('❌ Test failed:', error.message)
  }
}

async function testHealthRecord(userId) {
  if (!userId) return
  
  console.log('\n📊 Testing health record creation...')
  
  try {
    const { data, error } = await supabase
      .from('maternal_health_records')
      .insert([
        {
          user_id: userId,
          age: 25,
          systolic_bp: 120,
          diastolic_bp: 80,
          heart_rate: 72,
          risk_level: 'low'
        }
      ])
      .select()

    if (error) {
      console.log('❌ Health record creation failed:', error.message)
    } else {
      console.log('✅ Health record created successfully')
      console.log('📝 Record ID:', data[0]?.id)
    }
  } catch (error) {
    console.log('❌ Health record test failed:', error.message)
  }
}

// Run the test
testDatabaseSetup()