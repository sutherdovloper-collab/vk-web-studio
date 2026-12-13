/*
# Tighten privileges on appointment_requests to insert-only

1. Modified Tables
- `appointment_requests` — no schema changes; privileges only.

2. Security changes
- The table had SELECT, UPDATE and DELETE privileges granted to `anon` and
  `authenticated`. No read/update/delete policies exist, so row level security
  already blocks those operations, but the grants are wider than the app needs.
- Revoke SELECT, UPDATE and DELETE from `anon` and `authenticated`, leaving
  INSERT (on the inquiry columns only) as the sole capability. Submitted
  inquiries remain private to the salon; nothing else about the site changes.
- Add a supplementary INSERT-only policy name no-op: existing policy
  "Anyone can submit an inquiry" is unchanged.
*/

REVOKE SELECT, UPDATE, DELETE ON appointment_requests FROM anon, authenticated;

GRANT INSERT (name, email, phone, service, preferred_date, message)
  ON appointment_requests TO anon, authenticated;
