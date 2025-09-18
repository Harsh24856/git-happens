const db = require('../db');

// Middleware to check if database is available
const checkDbConnection = async (req, res, next) => {
  try {
    await db.testConnection();
    req.dbAvailable = true;
    next();
  } catch (error) {
    req.dbAvailable = false;
    next();
  }
};

// Middleware to require database connection
const requireDb = async (req, res, next) => {
  try {
    await db.testConnection();
    next();
  } catch (error) {
    return res.status(503).json({
      error: 'Database service unavailable',
      message: 'Supabase is not configured or unavailable.',
      instructions: [
        '1. Create a Supabase project at https://supabase.com',
        '2. Get your project URL and anon key from Settings > API',
        '3. Add SUPABASE_URL and SUPABASE_ANON_KEY to your .env file',
        '4. Restart the server'
      ]
    });
  }
};

module.exports = { checkDbConnection, requireDb };