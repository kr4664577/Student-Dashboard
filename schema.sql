-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  progress INTEGER NOT NULL CHECK (progress >= 0 AND progress <= 100),
  icon_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Seed initial mock data
INSERT INTO courses (title, progress, icon_name)
VALUES
  ('Advanced React Patterns', 75, 'Code2'),
  ('Framer Motion Masterclass', 40, 'Sparkles'),
  ('Next.js Production Architectures', 90, 'Cpu'),
  ('Tailwind Responsive Design', 100, 'Layers')
ON CONFLICT DO NOTHING;
