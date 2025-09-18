-- Complete Supabase Setup for Maternal Health App
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/apxppnxczfxamqvmvbmx/sql)

-- ============================================================================
-- 1. AUTHENTICATION SETUP
-- ============================================================================

-- Create profiles table for additional user information
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE,
  govt_id TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  date_of_birth DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security on profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- 2. MATERNAL HEALTH RECORDS TABLE
-- ============================================================================

-- Drop existing table if it exists (to recreate with proper structure)
DROP TABLE IF EXISTS maternal_health_records CASCADE;

-- Create maternal health records table with proper UUID user_id
CREATE TABLE maternal_health_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  age INTEGER NOT NULL CHECK (age > 0 AND age < 150),
  systolic_bp INTEGER NOT NULL CHECK (systolic_bp > 0 AND systolic_bp < 300),
  diastolic_bp INTEGER NOT NULL CHECK (diastolic_bp > 0 AND diastolic_bp < 200),
  bs DECIMAL CHECK (bs >= 0 AND bs <= 30),
  body_temp DECIMAL CHECK (body_temp >= 90 AND body_temp <= 110),
  heart_rate INTEGER CHECK (heart_rate > 0 AND heart_rate < 300),
  risk_level TEXT DEFAULT 'unknown' CHECK (risk_level IN ('low', 'medium', 'high', 'unknown')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security on maternal_health_records
ALTER TABLE maternal_health_records ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- 3. INDEXES FOR PERFORMANCE
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_maternal_health_user_id ON maternal_health_records(user_id);
CREATE INDEX IF NOT EXISTS idx_maternal_health_created_at ON maternal_health_records(created_at);
CREATE INDEX IF NOT EXISTS idx_maternal_health_risk_level ON maternal_health_records(risk_level);
CREATE INDEX IF NOT EXISTS idx_profiles_username ON profiles(username);

-- ============================================================================
-- 4. ROW LEVEL SECURITY POLICIES
-- ============================================================================

-- Profiles table policies
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;

CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Maternal health records policies
DROP POLICY IF EXISTS "Users can view own records" ON maternal_health_records;
DROP POLICY IF EXISTS "Users can insert own records" ON maternal_health_records;
DROP POLICY IF EXISTS "Users can update own records" ON maternal_health_records;
DROP POLICY IF EXISTS "Users can delete own records" ON maternal_health_records;

CREATE POLICY "Users can view own records" ON maternal_health_records
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own records" ON maternal_health_records
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own records" ON maternal_health_records
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own records" ON maternal_health_records
  FOR DELETE USING (auth.uid() = user_id);

-- ============================================================================
-- 5. FUNCTIONS AND TRIGGERS
-- ============================================================================

-- Function to handle new user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, username, govt_id, full_name, phone)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'govt_id',
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
    NEW.phone
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for new user registration
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Triggers for updated_at columns
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_maternal_health_updated_at ON maternal_health_records;
CREATE TRIGGER update_maternal_health_updated_at
  BEFORE UPDATE ON maternal_health_records
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- 6. HELPER FUNCTIONS FOR STATISTICS
-- ============================================================================

-- Function to get user statistics (can be called from Edge Functions)
CREATE OR REPLACE FUNCTION get_user_maternal_health_stats(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
  result JSON;
BEGIN
  SELECT json_build_object(
    'total_records', COUNT(*),
    'avg_systolic_bp', ROUND(AVG(systolic_bp), 2),
    'avg_diastolic_bp', ROUND(AVG(diastolic_bp), 2),
    'avg_heart_rate', ROUND(AVG(heart_rate), 2),
    'risk_distribution', (
      SELECT json_object_agg(risk_level, count)
      FROM (
        SELECT risk_level, COUNT(*) as count
        FROM maternal_health_records
        WHERE user_id = user_uuid
        GROUP BY risk_level
      ) risk_counts
    ),
    'latest_record_date', MAX(created_at)
  )
  INTO result
  FROM maternal_health_records
  WHERE user_id = user_uuid;
  
  RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- 7. ENABLE REALTIME (OPTIONAL)
-- ============================================================================

-- Enable realtime for maternal health records (for live updates)
ALTER PUBLICATION supabase_realtime ADD TABLE maternal_health_records;
ALTER PUBLICATION supabase_realtime ADD TABLE profiles;

-- ============================================================================
-- 8. GRANT PERMISSIONS
-- ============================================================================

-- Grant necessary permissions to authenticated users
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON TABLE profiles TO authenticated;
GRANT ALL ON TABLE maternal_health_records TO authenticated;

-- Grant permissions to anon users (for signup)
GRANT USAGE ON SCHEMA public TO anon;
GRANT INSERT ON TABLE profiles TO anon;

-- ============================================================================
-- 9. VERIFICATION QUERIES
-- ============================================================================

-- Verify tables were created
SELECT 
  table_name, 
  table_type,
  is_insertable_into
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('profiles', 'maternal_health_records');

-- Verify RLS is enabled
SELECT 
  schemaname, 
  tablename, 
  rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('profiles', 'maternal_health_records');

-- Verify policies exist
SELECT 
  schemaname, 
  tablename, 
  policyname, 
  cmd,
  qual
FROM pg_policies 
WHERE schemaname = 'public' 
AND tablename IN ('profiles', 'maternal_health_records');

-- Note: Auth settings are configured in the Supabase dashboard
-- Go to: https://supabase.com/dashboard/project/apxppnxczfxamqvmvbmx/auth/settings

-- ============================================================================
-- SETUP COMPLETE!
-- ============================================================================

-- Your Supabase project is now configured with:
-- ✅ User authentication with profiles
-- ✅ Maternal health records with proper RLS
-- ✅ Secure policies for data access
-- ✅ Automatic profile creation on signup
-- ✅ Performance indexes
-- ✅ Data validation constraints
-- ✅ Realtime capabilities
-- ✅ Helper functions for statistics

SELECT 'Supabase setup completed successfully! 🎉' as status;