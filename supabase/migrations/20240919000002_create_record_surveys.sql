-- Create record_surveys table for tracking which records have been reviewed
CREATE TABLE IF NOT EXISTS record_surveys (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    record_id UUID NOT NULL,
    user_id UUID NOT NULL,
    surveyed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_record_surveys_record_id ON record_surveys(record_id);
CREATE INDEX IF NOT EXISTS idx_record_surveys_user_id ON record_surveys(user_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_record_surveys_unique ON record_surveys(record_id, user_id);

-- Add RLS (Row Level Security) policies
ALTER TABLE record_surveys ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only access their own survey records
CREATE POLICY "Users can view their own survey records" ON record_surveys
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own survey records" ON record_surveys
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own survey records" ON record_surveys
    FOR UPDATE USING (auth.uid() = user_id);

-- Add comment
COMMENT ON TABLE record_surveys IS 'Tracks which health records have been reviewed/surveyed by users';