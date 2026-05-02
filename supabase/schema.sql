-- Create drivers table
CREATE TABLE drivers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('F1', 'MotoGP')),
  team TEXT NOT NULL,
  frame_url TEXT,
  weighted_score INTEGER DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create analytics_events table
CREATE TABLE analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  driver_id UUID REFERENCES drivers(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL CHECK (action_type IN ('select', 'download', 'share')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert some initial data
INSERT INTO drivers (name, category, team, weighted_score) VALUES
('Charles Leclerc', 'F1', 'Ferrari', 1204),
('Marc Marquez', 'MotoGP', 'Gresini', 988),
('Lando Norris', 'F1', 'McLaren', 856),
('Max Verstappen', 'F1', 'Red Bull', 750),
('Francesco Bagnaia', 'MotoGP', 'Ducati', 720),
('Lewis Hamilton', 'F1', 'Mercedes', 680);
