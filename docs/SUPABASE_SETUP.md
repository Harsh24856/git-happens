# Supabase Setup Guide

## Why Supabase?
- ✅ No local installation required
- ✅ Free tier available
- ✅ Built-in authentication
- ✅ Real-time features
- ✅ Auto-generated APIs
- ✅ Web dashboard for database management

## Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up for a free account
3. Click "New Project"
4. Choose your organization
5. Fill in project details:
   - **Name**: `maatri-care` (or any name you prefer)
   - **Database Password**: Choose a strong password
   - **Region**: Choose closest to your location
6. Click "Create new project"

## Step 2: Get Your Project Credentials

1. Once your project is created, go to **Settings** > **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)
   - **service_role secret key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

## Step 3: Update Your .env File

Replace the placeholder values in your `.env` file:

```env
# Replace these with your actual Supabase credentials
SUPABASE_URL="https://your-project-id.supabase.co"
SUPABASE_ANON_KEY="your_anon_key_here"
SUPABASE_SERVICE_ROLE_KEY="your_service_role_key_here"
```

## Step 4: Create Database Tables

1. Go to your Supabase dashboard
2. Click on **Table Editor** in the sidebar
3. Create the tables you need for your maternal health app

### Example: Create a maternal_health table

```sql
-- Go to SQL Editor in Supabase dashboard and run this:

CREATE TABLE maternal_health_records (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  age INTEGER,
  systolic_bp INTEGER,
  diastolic_bp INTEGER,
  bs DECIMAL,
  body_temp DECIMAL,
  heart_rate INTEGER,
  risk_level TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE maternal_health_records ENABLE ROW LEVEL SECURITY;

-- Create policy so users can only see their own records
CREATE POLICY "Users can view own records" ON maternal_health_records
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own records" ON maternal_health_records
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own records" ON maternal_health_records
  FOR UPDATE USING (auth.uid() = user_id);
```

## Step 5: Test the Connection

1. Restart your server:
```bash
cd back/express
npm start
```

2. Check the health endpoint:
```bash
curl http://localhost:3000/
```

You should see:
```json
{
  "server": "running",
  "services": {
    "supabase": "connected",
    "gemini": "configured"
  }
}
```

## Step 6: Update Your Routes to Use Supabase

Here's an example of how to update your maternal health routes:

```javascript
// Example: back/express/routes/maternal_health_supabase.js
const express = require('express');
const router = express.Router();
const { supabase } = require('../db');

// Create a new maternal health record
router.post('/records', async (req, res) => {
  try {
    const { age, systolic_bp, diastolic_bp, bs, body_temp, heart_rate } = req.body;
    
    const { data, error } = await supabase
      .from('maternal_health_records')
      .insert([
        {
          user_id: req.user.id, // from auth middleware
          age,
          systolic_bp,
          diastolic_bp,
          bs,
          body_temp,
          heart_rate
        }
      ])
      .select();

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's maternal health records
router.get('/records', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('maternal_health_records')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

## Benefits of This Setup

### 1. **No Local Database Required**
- No PostgreSQL installation needed
- No database server management
- Automatic backups and scaling

### 2. **Built-in Features**
- User authentication (if needed later)
- Real-time subscriptions
- File storage
- Edge functions

### 3. **Easy Management**
- Web-based dashboard
- SQL editor
- Table editor
- API documentation

### 4. **Security**
- Row Level Security (RLS)
- Built-in user management
- API key management

## Current Status After Setup

✅ **Server running** - No local database required  
✅ **Gemini AI working** - Post-delivery advice available  
✅ **Supabase connected** - Cloud database ready  
✅ **Easy scaling** - Handles growth automatically  

## Troubleshooting

### "Supabase not configured" Error
1. Check your `.env` file has the correct SUPABASE_URL and SUPABASE_ANON_KEY
2. Verify the values are copied correctly from Supabase dashboard
3. Restart your server after updating `.env`

### Connection Issues
1. Check your internet connection
2. Verify your Supabase project is active (not paused)
3. Check Supabase status page: https://status.supabase.com

### API Errors
1. Check your API keys are correct
2. Verify table names match your database schema
3. Check Row Level Security policies if using auth

## Next Steps

1. **Set up your Supabase project** (5 minutes)
2. **Update your .env file** with credentials
3. **Create your database tables** using SQL editor
4. **Test the connection** with the health endpoint
5. **Update your routes** to use Supabase methods

This setup is much simpler than PostgreSQL and gives you a production-ready database instantly! 🚀