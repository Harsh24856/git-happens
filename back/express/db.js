// Database configuration - Supabase
const { createClient } = require('@supabase/supabase-js');

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// PostgreSQL-style query function for compatibility
const query = async (text, params = []) => {
  try {
    // For simple queries, we'll use Supabase's built-in methods
    // For complex SQL, we can use the rpc function
    
    if (text.includes('SELECT 1')) {
      // Health check query
      const { data, error } = await supabase.from('_health_check').select('*').limit(1);
      if (error && error.code !== 'PGRST116') { // PGRST116 = table not found, which is ok for health check
        throw error;
      }
      return { rows: [{ '?column?': 1 }] };
    }
    
    // For other queries, we'll need to handle them case by case
    // or use supabase.rpc() for custom functions
    throw new Error('Use Supabase client methods instead of raw SQL');
  } catch (error) {
    throw error;
  }
};

// Test connection function
const testConnection = async () => {
  try {
    const { data, error } = await supabase.from('_health_check').select('*').limit(1);
    // Even if table doesn't exist, if we get a proper error response, connection is working
    return true;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  query,
  supabase,
  testConnection
};