/*
# Create appointment_requests table

1. New Tables
- `appointment_requests`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name` (text, not null) - client's full name
  - `email` (text, not null) - client's contact email
  - `phone` (text, not null) - client's contact phone
  - `service` (text, not null) - requested beauty service
  - `preferred_date` (date, not null) - client's preferred appointment date
  - `message` (text, nullable) - optional note from the client
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `appointment_requests`.
- Insert-only access: visitors (anon) and signed-in users may SUBMIT an
  inquiry, but nobody can read submitted inquiries through the public API —
  inquiries are private to the salon. No SELECT/UPDATE/DELETE policies are
  created on purpose.
- Grant INSERT (and sequence-free uuid defaults) to `anon` + `authenticated`.
*/

CREATE TABLE IF NOT EXISTS appointment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  preferred_date date NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE appointment_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, phone, service, preferred_date, message)
  ON appointment_requests TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit an inquiry" ON appointment_requests;
CREATE POLICY "Anyone can submit an inquiry"
ON appointment_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
