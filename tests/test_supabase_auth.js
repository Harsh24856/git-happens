// Quick test script for Supabase Authentication
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: 'back/express/.env' });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

console.log('Testing Supabase Authentication...');
console.log('URL:', supabaseUrl);
console.log('Key:', supabaseKey ? 'Present' : 'Missing');

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    // Test basic connection
    const { data, error } = await supabase.from('_health_check').select('*').limit(1);
    
    if (error && error.code !== 'PGRST116') {
      throw error;
    }
    
    console.log('✅ Supabase connection successful');
    
    // Test auth service
    const { data: authData, error: authError } = await supabase.auth.getSession();
    
    if (authError) {
      throw authError;
    }
    
    console.log('✅ Supabase Auth service accessible');
    console.log('Current session:', authData.session ? 'Active' : 'None');
    
  } catch (error) {
    console.error('❌ Supabase test failed:', error.message);
  }
}

testConnection();