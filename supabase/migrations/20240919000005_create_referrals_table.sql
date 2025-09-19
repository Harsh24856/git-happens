-- Create referrals table for hospital/partner referrals
CREATE TABLE IF NOT EXISTS referrals (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    patient_id UUID REFERENCES pre_pregnancy_records(id) ON DELETE CASCADE,
    patient_name TEXT NOT NULL,
    risk_score DECIMAL(5,3),
    hospital_type TEXT NOT NULL CHECK (hospital_type IN ('government', 'partner', 'private', 'community')),
    urgency_level TEXT NOT NULL CHECK (urgency_level IN ('urgent', 'priority', 'routine')),
    notes TEXT,
    contact_preference TEXT DEFAULT 'phone' CHECK (contact_preference IN ('phone', 'sms', 'whatsapp', 'email')),
    referred_by TEXT NOT NULL, -- User ID or email of the referring worker
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'acknowledged', 'scheduled', 'completed', 'cancelled')),
    hospital_response TEXT,
    scheduled_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_referrals_patient_id ON referrals(patient_id);
CREATE INDEX IF NOT EXISTS idx_referrals_referred_by ON referrals(referred_by);
CREATE INDEX IF NOT EXISTS idx_referrals_status ON referrals(status);
CREATE INDEX IF NOT EXISTS idx_referrals_urgency ON referrals(urgency_level);
CREATE INDEX IF NOT EXISTS idx_referrals_created_at ON referrals(created_at);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_referrals_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_referrals_updated_at
    BEFORE UPDATE ON referrals
    FOR EACH ROW
    EXECUTE FUNCTION update_referrals_updated_at();

-- Add RLS (Row Level Security) policies
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view referrals they created
CREATE POLICY "Users can view their own referrals" ON referrals
    FOR SELECT USING (referred_by = auth.jwt() ->> 'email');

-- Policy: Users can create referrals
CREATE POLICY "Users can create referrals" ON referrals
    FOR INSERT WITH CHECK (referred_by = auth.jwt() ->> 'email');

-- Policy: Users can update referrals they created
CREATE POLICY "Users can update their own referrals" ON referrals
    FOR UPDATE USING (referred_by = auth.jwt() ->> 'email');

-- Create hospitals/facilities reference table for future use
CREATE TABLE IF NOT EXISTS healthcare_facilities (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('government', 'partner', 'private', 'community')),
    address TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    specialties TEXT[], -- Array of specialties
    availability TEXT, -- Operating hours
    beds_available INTEGER DEFAULT 0,
    contact_person TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for healthcare facilities
CREATE INDEX IF NOT EXISTS idx_facilities_type ON healthcare_facilities(type);
CREATE INDEX IF NOT EXISTS idx_facilities_location ON healthcare_facilities(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_facilities_active ON healthcare_facilities(is_active);

-- Insert sample healthcare facilities
INSERT INTO healthcare_facilities (name, type, address, phone, specialties, availability, beds_available) VALUES
('District Government Hospital', 'government', 'Main Road, District Center', '+91-11-12345678', ARRAY['Obstetrics', 'Gynecology', 'Emergency'], '24/7', 15),
('Community Health Center', 'community', 'Village Road, Block Office', '+91-11-87654321', ARRAY['Primary Care', 'Maternal Health'], '8 AM - 8 PM', 5),
('NGO Partner Clinic', 'partner', 'NGO Complex, Sector 15', '+91-11-11223344', ARRAY['Maternal Health', 'Child Care'], '9 AM - 6 PM', 8),
('Private Maternity Hospital', 'private', 'Medical Complex, City Center', '+91-11-99887766', ARRAY['Obstetrics', 'Gynecology', 'NICU'], '24/7', 25);

-- Add RLS for healthcare facilities (public read access)
ALTER TABLE healthcare_facilities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active facilities" ON healthcare_facilities
    FOR SELECT USING (is_active = true);

-- Only authenticated users can modify facilities (for admin purposes)
CREATE POLICY "Authenticated users can manage facilities" ON healthcare_facilities
    FOR ALL USING (auth.role() = 'authenticated');