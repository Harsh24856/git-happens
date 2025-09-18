-- Create maternal health records table
CREATE TABLE maternal_health_records (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL DEFAULT 'anonymous',
  age INTEGER NOT NULL,
  systolic_bp INTEGER NOT NULL,
  diastolic_bp INTEGER NOT NULL,
  bs DECIMAL,
  body_temp DECIMAL,
  heart_rate INTEGER,
  risk_level TEXT DEFAULT 'unknown',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_maternal_health_user_id ON maternal_health_records(user_id);
CREATE INDEX idx_maternal_health_created_at ON maternal_health_records(created_at);

-- Add some sample data for testing (optional)
INSERT INTO maternal_health_records (user_id, age, systolic_bp, diastolic_bp, bs, body_temp, heart_rate, risk_level) VALUES
('test_user_1', 25, 120, 80, 6.5, 98.6, 72, 'low'),
('test_user_1', 28, 130, 85, 7.2, 99.1, 78, 'medium'),
('test_user_2', 32, 140, 90, 8.1, 100.2, 85, 'high');

-- Verify the table was created
SELECT * FROM maternal_health_records LIMIT 5;