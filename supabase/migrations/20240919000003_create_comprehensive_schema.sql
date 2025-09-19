-- Comprehensive schema for maternal health platform
-- This migration creates all necessary tables for the complete end-to-end solution

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- User profiles table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    full_name TEXT,
    avatar_url TEXT,
    phone TEXT,
    date_of_birth DATE,
    emergency_contact_name TEXT,
    emergency_contact_phone TEXT,
    healthcare_provider TEXT,
    insurance_info JSONB,
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pregnancy tracking table
CREATE TABLE IF NOT EXISTS pregnancy_tracking (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    last_menstrual_period DATE NOT NULL,
    due_date DATE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    pregnancy_type TEXT DEFAULT 'singleton', -- singleton, twins, etc.
    healthcare_provider TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pregnancy symptoms tracking
CREATE TABLE IF NOT EXISTS pregnancy_symptoms (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    pregnancy_id UUID REFERENCES pregnancy_tracking(id) ON DELETE CASCADE,
    symptom TEXT NOT NULL,
    severity TEXT CHECK (severity IN ('mild', 'moderate', 'severe')),
    notes TEXT,
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    pregnancy_id UUID REFERENCES pregnancy_tracking(id) ON DELETE CASCADE,
    appointment_date TIMESTAMP WITH TIME ZONE NOT NULL,
    type TEXT NOT NULL, -- checkup, ultrasound, lab_work, etc.
    provider_name TEXT,
    location TEXT,
    notes TEXT,
    status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled', 'rescheduled')),
    reminder_sent BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Health measurements table
CREATE TABLE IF NOT EXISTS health_measurements (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    pregnancy_id UUID REFERENCES pregnancy_tracking(id) ON DELETE CASCADE,
    measurement_type TEXT NOT NULL, -- weight, blood_pressure, glucose, etc.
    value JSONB NOT NULL, -- flexible storage for different measurement types
    unit TEXT,
    measured_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    notes TEXT
);

-- Community groups table
CREATE TABLE IF NOT EXISTS community_groups (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    color TEXT DEFAULT 'blue',
    group_type TEXT DEFAULT 'public' CHECK (group_type IN ('public', 'private')),
    member_count INTEGER DEFAULT 0,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Group members table
CREATE TABLE IF NOT EXISTS group_members (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    group_id UUID REFERENCES community_groups(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT DEFAULT 'member' CHECK (role IN ('member', 'moderator', 'admin')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(group_id, user_id)
);

-- Community posts table
CREATE TABLE IF NOT EXISTS community_posts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    group_id UUID REFERENCES community_groups(id) ON DELETE SET NULL,
    content TEXT NOT NULL,
    post_type TEXT DEFAULT 'text' CHECK (post_type IN ('text', 'image', 'poll', 'question')),
    media_urls TEXT[],
    tags TEXT[],
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    is_pinned BOOLEAN DEFAULT false,
    is_anonymous BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Post likes table
CREATE TABLE IF NOT EXISTS post_likes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    post_id UUID REFERENCES community_posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(post_id, user_id)
);

-- Post comments table
CREATE TABLE IF NOT EXISTS post_comments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    post_id UUID REFERENCES community_posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    parent_comment_id UUID REFERENCES post_comments(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    likes_count INTEGER DEFAULT 0,
    is_anonymous BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Expert Q&A table
CREATE TABLE IF NOT EXISTS expert_questions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    category TEXT NOT NULL,
    is_anonymous BOOLEAN DEFAULT false,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'answered', 'closed')),
    priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Expert answers table
CREATE TABLE IF NOT EXISTS expert_answers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    question_id UUID REFERENCES expert_questions(id) ON DELETE CASCADE,
    expert_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    answer TEXT NOT NULL,
    is_verified BOOLEAN DEFAULT false,
    helpful_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Birth stories table
CREATE TABLE IF NOT EXISTS birth_stories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    story TEXT NOT NULL,
    birth_type TEXT, -- natural, c_section, water_birth, etc.
    birth_date DATE,
    baby_weight DECIMAL,
    labor_duration_hours DECIMAL,
    complications TEXT[],
    positive_aspects TEXT[],
    advice TEXT,
    is_anonymous BOOLEAN DEFAULT false,
    is_featured BOOLEAN DEFAULT false,
    likes_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Health library articles table
CREATE TABLE IF NOT EXISTS health_articles (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    summary TEXT,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    tags TEXT[],
    author_name TEXT,
    author_credentials TEXT,
    read_time_minutes INTEGER,
    is_featured BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    last_reviewed DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User article bookmarks
CREATE TABLE IF NOT EXISTS article_bookmarks (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    article_id UUID REFERENCES health_articles(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, article_id)
);

-- Emergency contacts table
CREATE TABLE IF NOT EXISTS emergency_contacts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    relationship TEXT,
    phone TEXT NOT NULL,
    email TEXT,
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Medication tracking table
CREATE TABLE IF NOT EXISTS medications (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    pregnancy_id UUID REFERENCES pregnancy_tracking(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    dosage TEXT,
    frequency TEXT,
    start_date DATE,
    end_date DATE,
    prescribed_by TEXT,
    notes TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Medication reminders table
CREATE TABLE IF NOT EXISTS medication_reminders (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    medication_id UUID REFERENCES medications(id) ON DELETE CASCADE,
    reminder_time TIME NOT NULL,
    days_of_week INTEGER[], -- 0=Sunday, 1=Monday, etc.
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Baby development milestones table
CREATE TABLE IF NOT EXISTS baby_milestones (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    week INTEGER NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    size_comparison TEXT,
    developments TEXT[],
    tips TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User milestone tracking
CREATE TABLE IF NOT EXISTS user_milestones (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    pregnancy_id UUID REFERENCES pregnancy_tracking(id) ON DELETE CASCADE,
    milestone_id UUID REFERENCES baby_milestones(id) ON DELETE CASCADE,
    reached_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    notes TEXT
);

-- Exercise tracking table
CREATE TABLE IF NOT EXISTS exercise_sessions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    pregnancy_id UUID REFERENCES pregnancy_tracking(id) ON DELETE CASCADE,
    exercise_type TEXT NOT NULL,
    duration_minutes INTEGER,
    intensity TEXT CHECK (intensity IN ('low', 'moderate', 'high')),
    notes TEXT,
    session_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Nutrition tracking table
CREATE TABLE IF NOT EXISTS nutrition_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    pregnancy_id UUID REFERENCES pregnancy_tracking(id) ON DELETE CASCADE,
    meal_type TEXT CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
    food_items JSONB NOT NULL,
    calories INTEGER,
    nutrients JSONB, -- vitamins, minerals, etc.
    log_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_pregnancy_tracking_user_id ON pregnancy_tracking(user_id);
CREATE INDEX IF NOT EXISTS idx_pregnancy_tracking_active ON pregnancy_tracking(user_id, is_active);
CREATE INDEX IF NOT EXISTS idx_pregnancy_symptoms_user_id ON pregnancy_symptoms(user_id);
CREATE INDEX IF NOT EXISTS idx_appointments_user_id ON appointments(user_id);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_community_posts_group_id ON community_posts(group_id);
CREATE INDEX IF NOT EXISTS idx_community_posts_created_at ON community_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_post_likes_post_id ON post_likes(post_id);
CREATE INDEX IF NOT EXISTS idx_post_comments_post_id ON post_comments(post_id);
CREATE INDEX IF NOT EXISTS idx_health_articles_category ON health_articles(category);
CREATE INDEX IF NOT EXISTS idx_health_articles_featured ON health_articles(is_featured);

-- Create functions for updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at columns (with IF NOT EXISTS equivalent)
DO $$ 
BEGIN
    -- Drop existing triggers if they exist and recreate them
    DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
    CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    
    DROP TRIGGER IF EXISTS update_pregnancy_tracking_updated_at ON pregnancy_tracking;
    CREATE TRIGGER update_pregnancy_tracking_updated_at BEFORE UPDATE ON pregnancy_tracking FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    
    DROP TRIGGER IF EXISTS update_appointments_updated_at ON appointments;
    CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    
    DROP TRIGGER IF EXISTS update_community_groups_updated_at ON community_groups;
    CREATE TRIGGER update_community_groups_updated_at BEFORE UPDATE ON community_groups FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    
    DROP TRIGGER IF EXISTS update_community_posts_updated_at ON community_posts;
    CREATE TRIGGER update_community_posts_updated_at BEFORE UPDATE ON community_posts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    
    DROP TRIGGER IF EXISTS update_post_comments_updated_at ON post_comments;
    CREATE TRIGGER update_post_comments_updated_at BEFORE UPDATE ON post_comments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    
    DROP TRIGGER IF EXISTS update_expert_questions_updated_at ON expert_questions;
    CREATE TRIGGER update_expert_questions_updated_at BEFORE UPDATE ON expert_questions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    
    DROP TRIGGER IF EXISTS update_expert_answers_updated_at ON expert_answers;
    CREATE TRIGGER update_expert_answers_updated_at BEFORE UPDATE ON expert_answers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    
    DROP TRIGGER IF EXISTS update_birth_stories_updated_at ON birth_stories;
    CREATE TRIGGER update_birth_stories_updated_at BEFORE UPDATE ON birth_stories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    
    DROP TRIGGER IF EXISTS update_health_articles_updated_at ON health_articles;
    CREATE TRIGGER update_health_articles_updated_at BEFORE UPDATE ON health_articles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
END $$;

-- Function to update group member count
CREATE OR REPLACE FUNCTION update_group_member_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE community_groups 
        SET member_count = member_count + 1 
        WHERE id = NEW.group_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE community_groups 
        SET member_count = member_count - 1 
        WHERE id = OLD.group_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ language 'plpgsql';

-- Trigger for group member count
DROP TRIGGER IF EXISTS update_group_member_count_trigger ON group_members;
CREATE TRIGGER update_group_member_count_trigger
    AFTER INSERT OR DELETE ON group_members
    FOR EACH ROW EXECUTE FUNCTION update_group_member_count();

-- Function to update post likes count
CREATE OR REPLACE FUNCTION update_post_likes_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE community_posts 
        SET likes_count = likes_count + 1 
        WHERE id = NEW.post_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE community_posts 
        SET likes_count = likes_count - 1 
        WHERE id = OLD.post_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ language 'plpgsql';

-- Trigger for post likes count
DROP TRIGGER IF EXISTS update_post_likes_count_trigger ON post_likes;
CREATE TRIGGER update_post_likes_count_trigger
    AFTER INSERT OR DELETE ON post_likes
    FOR EACH ROW EXECUTE FUNCTION update_post_likes_count();

-- Function to update post comments count
CREATE OR REPLACE FUNCTION update_post_comments_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE community_posts 
        SET comments_count = comments_count + 1 
        WHERE id = NEW.post_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE community_posts 
        SET comments_count = comments_count - 1 
        WHERE id = OLD.post_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ language 'plpgsql';

-- Trigger for post comments count
DROP TRIGGER IF EXISTS update_post_comments_count_trigger ON post_comments;
CREATE TRIGGER update_post_comments_count_trigger
    AFTER INSERT OR DELETE ON post_comments
    FOR EACH ROW EXECUTE FUNCTION update_post_comments_count();

-- Insert default community groups
INSERT INTO community_groups (name, description, color, group_type) VALUES
('First Trimester', 'Support for weeks 1-12 of pregnancy', 'green', 'public'),
('Second Trimester', 'Support for weeks 13-27 of pregnancy', 'purple', 'public'),
('Third Trimester', 'Support for weeks 28-40 of pregnancy', 'blue', 'public'),
('New Moms', 'Postpartum support and newborn care', 'pink', 'public'),
('Breastfeeding Support', 'Tips, advice, and encouragement for breastfeeding', 'orange', 'public'),
('Working Moms', 'Balancing career and motherhood', 'indigo', 'public'),
('High-Risk Pregnancy', 'Support for high-risk pregnancies', 'red', 'public'),
('Teen Moms', 'Support for young mothers', 'yellow', 'public'),
('Multiple Pregnancy', 'Support for twins, triplets, and more', 'teal', 'public'),
('Loss Support', 'Support for pregnancy and infant loss', 'gray', 'public')
ON CONFLICT (name) DO NOTHING;

-- Insert sample baby milestones
INSERT INTO baby_milestones (week, title, description, size_comparison, developments, tips) VALUES
(4, 'The Beginning', 'Your baby is just beginning to develop', 'Poppy seed', ARRAY['Heart begins to form', 'Neural tube develops'], ARRAY['Start taking prenatal vitamins', 'Avoid alcohol and smoking']),
(8, 'Major Development', 'All major organs are beginning to form', 'Raspberry', ARRAY['Heart beats regularly', 'Arms and legs are growing', 'Facial features forming'], ARRAY['Schedule your first prenatal appointment', 'Eat folate-rich foods']),
(12, 'End of First Trimester', 'Your baby is now fully formed', 'Lime', ARRAY['All organs are formed', 'Fingers and toes are distinct', 'Baby can make fists'], ARRAY['Morning sickness may improve', 'Consider sharing your news']),
(16, 'Growing Strong', 'Your baby is getting bigger and stronger', 'Avocado', ARRAY['Sex can be determined', 'Baby can hear sounds', 'Bones are hardening'], ARRAY['You might feel first movements', 'Time for anatomy scan']),
(20, 'Halfway Point', 'You are halfway through your pregnancy!', 'Banana', ARRAY['Baby can swallow and hear', 'Hair and nails are growing', 'Sleep patterns developing'], ARRAY['Anatomy scan scheduled', 'Start thinking about nursery']),
(24, 'Viability Milestone', 'Your baby could survive outside the womb with medical help', 'Ear of corn', ARRAY['Lungs are developing', 'Brain is growing rapidly', 'Baby responds to sounds'], ARRAY['Glucose screening test', 'Monitor baby movements']),
(28, 'Third Trimester Begins', 'Welcome to the third trimester!', 'Eggplant', ARRAY['Eyes can open and close', 'Baby can dream', 'Rapid brain development'], ARRAY['Start childbirth classes', 'Monitor for preterm labor signs']),
(32, 'Getting Ready', 'Your baby is preparing for life outside', 'Coconut', ARRAY['Bones are hardening', 'Immune system developing', 'Fat is accumulating'], ARRAY['Prepare hospital bag', 'Discuss birth plan']),
(36, 'Almost Ready', 'Your baby is considered full-term soon', 'Papaya', ARRAY['Lungs are nearly mature', 'Baby is gaining weight', 'Getting into position'], ARRAY['Weekly checkups begin', 'Watch for labor signs']),
(40, 'Full Term', 'Your baby is ready to be born!', 'Watermelon', ARRAY['Fully developed', 'Ready for birth', 'Waiting for labor'], ARRAY['Be ready for labor', 'Trust your body'])
ON CONFLICT (week) DO NOTHING;

-- Insert sample health articles
INSERT INTO health_articles (title, summary, content, category, tags, author_name, read_time_minutes, is_featured) VALUES
('Understanding Morning Sickness', 'Learn about causes, symptoms, and remedies for morning sickness', 'Morning sickness affects up to 80% of pregnant women...', 'pregnancy', ARRAY['morning sickness', 'nausea', 'first trimester'], 'Dr. Sarah Johnson', 5, true),
('Prenatal Nutrition Guide', 'Essential nutrients and foods for a healthy pregnancy', 'Proper nutrition during pregnancy is crucial for both mother and baby...', 'nutrition', ARRAY['nutrition', 'prenatal vitamins', 'healthy eating'], 'Dr. Maria Rodriguez', 8, true),
('Safe Exercises During Pregnancy', 'Stay active and healthy with pregnancy-safe workouts', 'Regular exercise during pregnancy has many benefits...', 'exercise', ARRAY['exercise', 'fitness', 'prenatal yoga'], 'Lisa Chen, CPT', 6, false),
('Postpartum Recovery Tips', 'What to expect and how to care for yourself after delivery', 'The postpartum period is a time of significant change...', 'postpartum', ARRAY['recovery', 'postpartum', 'self-care'], 'Dr. Jennifer Kim', 7, true),
('Breastfeeding Basics', 'Everything you need to know about breastfeeding', 'Breastfeeding provides optimal nutrition for your baby...', 'breastfeeding', ARRAY['breastfeeding', 'lactation', 'newborn'], 'Sarah Williams, IBCLC', 10, false)
ON CONFLICT (title) DO NOTHING;

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE pregnancy_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE pregnancy_symptoms ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_measurements ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE expert_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE birth_stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE article_bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE medications ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE nutrition_logs ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own pregnancy data" ON pregnancy_tracking FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pregnancy data" ON pregnancy_tracking FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pregnancy data" ON pregnancy_tracking FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own symptoms" ON pregnancy_symptoms FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own symptoms" ON pregnancy_symptoms FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own appointments" ON appointments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own appointments" ON appointments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own appointments" ON appointments FOR UPDATE USING (auth.uid() = user_id);

-- Community posts are public for viewing, but users can only modify their own
CREATE POLICY "Anyone can view community posts" ON community_posts FOR SELECT USING (true);
CREATE POLICY "Users can insert own posts" ON community_posts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own posts" ON community_posts FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own posts" ON community_posts FOR DELETE USING (auth.uid() = user_id);

-- Community groups are public
CREATE POLICY "Anyone can view community groups" ON community_groups FOR SELECT USING (true);

-- Group members can be viewed by anyone, but users can only manage their own membership
CREATE POLICY "Anyone can view group members" ON group_members FOR SELECT USING (true);
CREATE POLICY "Users can manage own membership" ON group_members FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can leave groups" ON group_members FOR DELETE USING (auth.uid() = user_id);

-- Health articles are public
CREATE POLICY "Anyone can view health articles" ON health_articles FOR SELECT USING (true);

-- Baby milestones are public
CREATE POLICY "Anyone can view baby milestones" ON baby_milestones FOR SELECT USING (true);

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;