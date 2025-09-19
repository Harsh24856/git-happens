-- Add family history columns to pre_pregnancy_records table
-- This migration adds the missing family history fields for comprehensive genetic assessment

-- Add family history columns to pre_pregnancy_records table
ALTER TABLE pre_pregnancy_records 
ADD COLUMN IF NOT EXISTS family_history_maternal_grandmother TEXT,
ADD COLUMN IF NOT EXISTS family_history_maternal_grandfather TEXT,
ADD COLUMN IF NOT EXISTS family_history_paternal_grandmother TEXT,
ADD COLUMN IF NOT EXISTS family_history_paternal_grandfather TEXT;

-- Add comments to document the new columns
COMMENT ON COLUMN pre_pregnancy_records.family_history_maternal_grandmother IS 'Medical history of the mother''s mother (maternal grandmother)';
COMMENT ON COLUMN pre_pregnancy_records.family_history_maternal_grandfather IS 'Medical history of the mother''s father (maternal grandfather)';
COMMENT ON COLUMN pre_pregnancy_records.family_history_paternal_grandmother IS 'Medical history of the father''s mother (paternal grandmother)';
COMMENT ON COLUMN pre_pregnancy_records.family_history_paternal_grandfather IS 'Medical history of the father''s father (paternal grandfather)';

-- Create indexes for better query performance on family history fields
CREATE INDEX IF NOT EXISTS idx_pre_pregnancy_family_history_maternal_grandmother ON pre_pregnancy_records(family_history_maternal_grandmother);
CREATE INDEX IF NOT EXISTS idx_pre_pregnancy_family_history_maternal_grandfather ON pre_pregnancy_records(family_history_maternal_grandfather);
CREATE INDEX IF NOT EXISTS idx_pre_pregnancy_family_history_paternal_grandmother ON pre_pregnancy_records(family_history_paternal_grandmother);
CREATE INDEX IF NOT EXISTS idx_pre_pregnancy_family_history_paternal_grandfather ON pre_pregnancy_records(family_history_paternal_grandfather);