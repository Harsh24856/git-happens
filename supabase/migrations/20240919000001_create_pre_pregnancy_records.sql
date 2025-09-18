-- Create pre_pregnancy_records table
CREATE TABLE IF NOT EXISTS pre_pregnancy_records (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL,
    name TEXT NOT NULL,
    age INTEGER NOT NULL,
    past_pregnancy_count INTEGER NOT NULL DEFAULT 0,
    blood_group_mother TEXT,
    blood_group_father TEXT,
    medical_bg_mother TEXT, -- Comma-separated medical conditions
    medical_bg_father TEXT, -- Comma-separated medical conditions
    years_since_last_pregnancy INTEGER,
    delivery_type TEXT,
    haemoglobin DECIMAL(4,2), -- e.g., 12.50 g/dL
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_pre_pregnancy_records_user_id ON pre_pregnancy_records(user_id);
CREATE INDEX IF NOT EXISTS idx_pre_pregnancy_records_created_at ON pre_pregnancy_records(created_at);

-- Add RLS (Row Level Security) policies
ALTER TABLE pre_pregnancy_records ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only access their own records
CREATE POLICY "Users can view their own pre-pregnancy records" ON pre_pregnancy_records
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own pre-pregnancy records" ON pre_pregnancy_records
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own pre-pregnancy records" ON pre_pregnancy_records
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own pre-pregnancy records" ON pre_pregnancy_records
    FOR DELETE USING (auth.uid() = user_id);

-- Add constraints
ALTER TABLE pre_pregnancy_records 
ADD CONSTRAINT check_age_positive CHECK (age > 0 AND age < 150);

ALTER TABLE pre_pregnancy_records 
ADD CONSTRAINT check_pregnancy_count_non_negative CHECK (past_pregnancy_count >= 0);

ALTER TABLE pre_pregnancy_records 
ADD CONSTRAINT check_years_since_pregnancy_non_negative CHECK (years_since_last_pregnancy >= 0);

ALTER TABLE pre_pregnancy_records 
ADD CONSTRAINT check_haemoglobin_positive CHECK (haemoglobin > 0 AND haemoglobin < 30);

-- Add valid blood group constraint
ALTER TABLE pre_pregnancy_records 
ADD CONSTRAINT check_blood_group_mother_valid 
CHECK (blood_group_mother IS NULL OR blood_group_mother IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'));

ALTER TABLE pre_pregnancy_records 
ADD CONSTRAINT check_blood_group_father_valid 
CHECK (blood_group_father IS NULL OR blood_group_father IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'));

-- Add valid delivery type constraint
ALTER TABLE pre_pregnancy_records 
ADD CONSTRAINT check_delivery_type_valid 
CHECK (delivery_type IS NULL OR delivery_type IN ('Normal', 'C-Section', 'Other'));

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_pre_pregnancy_records_updated_at 
    BEFORE UPDATE ON pre_pregnancy_records 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();