/*
# Create project_plans table (single-tenant, no auth)

1. New Tables
- `project_plans`
  - `id` (uuid, primary key, auto-generated)
  - `idea` (text, not null) — the original idea description typed by the visitor
  - `plan` (jsonb, not null) — the full generated plan: title, description, skills, technologies, roadmap steps, and budget estimate
  - `created_at` (timestamp, defaults to now)

2. Security
- Enable RLS on `project_plans`.
- Grant SELECT, INSERT, DELETE to `anon` + `authenticated` so the Data API can reach the table.
- Allow anon + authenticated full access because this is a single-tenant app with no sign-in; all generated plans are intentionally shared/public.
*/

CREATE TABLE IF NOT EXISTS project_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  idea text NOT NULL,
  plan jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE project_plans ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, DELETE ON project_plans TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view plans" ON project_plans;
CREATE POLICY "Anyone can view plans" ON project_plans
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can save plans" ON project_plans;
CREATE POLICY "Anyone can save plans" ON project_plans
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can delete plans" ON project_plans;
CREATE POLICY "Anyone can delete plans" ON project_plans
FOR DELETE TO anon, authenticated USING (true);
