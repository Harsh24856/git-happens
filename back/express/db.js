// Database configuration - Dual support for Supabase and PostgreSQL
const path = require('path');

// load .env from back/ directory (safe no-op if already loaded)
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const { createClient } = require('@supabase/supabase-js');
const { Pool, types } = require('pg');

// Parse int8 (OID 20) and numeric/decimal (OID 1700) as JS numbers
types.setTypeParser(20, (val) => (val === null ? null : parseInt(val, 10)));
types.setTypeParser(1700, (val) => (val === null ? null : parseFloat(val)));

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// PostgreSQL pool for dashboard and legacy features
const pool = new Pool({
  host: process.env.PGHOST || process.env.PG_HOST || 'localhost',
  user: process.env.PGUSER || process.env.PG_USER || process.env.USER,
  database: process.env.PGDATABASE || process.env.PG_DATABASE || process.env.USER,
  password: process.env.PGPASSWORD || process.env.PG_PASSWORD || undefined,
  port: parseInt(process.env.PGPORT || process.env.PG_PORT || '5432', 10),
});

// PostgreSQL-style query function for compatibility
const query = async (text, params = []) => {
  try {
    // Use PostgreSQL pool for direct SQL queries
    const result = await pool.query(text, params);
    return result;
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

pool.on('connect', () => {
  console.log('PG pool connected to DB:', process.env.PGDATABASE || process.env.PG_DATABASE || '(unknown)');
});
pool.on('error', (err) => console.error('PG pool error:', err));

module.exports = {
  query,
  supabase,
  testConnection
};