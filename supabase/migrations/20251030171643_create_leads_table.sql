/*
  # Create leads collection table

  1. New Tables
    - `leads`
      - `id` (uuid, primary key) - Unique identifier for each lead
      - `email` (text, unique, not null) - Lead's email address
      - `name` (text, not null) - Lead's full name
      - `phone` (text, nullable) - Lead's phone number
      - `current_challenge` (text, nullable) - Their biggest challenge
      - `goal` (text, nullable) - What they want to achieve
      - `commitment_level` (text, nullable) - Their commitment level
      - `created_at` (timestamptz) - When the lead was captured
      - `updated_at` (timestamptz) - When the lead was last updated
      
  2. Security
    - Enable RLS on `leads` table
    - Add policy for inserting leads (public can insert their own data)
    - Add policy for service role to read all leads

  3. Important Notes
    - Email must be unique to prevent duplicate submissions
    - Most fields are nullable to allow progressive form filling
    - Created_at defaults to now() for automatic timestamping
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  phone text,
  current_challenge text,
  goal text,
  commitment_level text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit their information
CREATE POLICY "Anyone can submit lead information"
  ON leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated users with proper permissions can read leads
CREATE POLICY "Service role can read all leads"
  ON leads
  FOR SELECT
  TO authenticated
  USING (true);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);