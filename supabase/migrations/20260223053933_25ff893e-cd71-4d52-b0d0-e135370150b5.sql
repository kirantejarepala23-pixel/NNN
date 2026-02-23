
-- Create destinations table for 1500+ places
CREATE TABLE public.destinations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  state TEXT NOT NULL,
  region TEXT NOT NULL DEFAULT 'India',
  category TEXT NOT NULL DEFAULT 'General',
  description TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '/placeholder.svg',
  lat DOUBLE PRECISION NOT NULL DEFAULT 0,
  lon DOUBLE PRECISION NOT NULL DEFAULT 0,
  weather_category TEXT NOT NULL DEFAULT 'Moderate',
  budget TEXT NOT NULL DEFAULT 'Budget',
  interests TEXT[] NOT NULL DEFAULT '{}',
  attractions TEXT[] NOT NULL DEFAULT '{}',
  cuisine TEXT[] NOT NULL DEFAULT '{}',
  shopping TEXT[] NOT NULL DEFAULT '{}',
  tips TEXT[] NOT NULL DEFAULT '{}',
  best_time TEXT NOT NULL DEFAULT '',
  best_months INT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS (public read, no write from client)
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;

-- Public read policy
CREATE POLICY "Destinations are publicly readable"
  ON public.destinations
  FOR SELECT
  USING (true);

-- Create index for faster queries
CREATE INDEX idx_destinations_state ON public.destinations(state);
CREATE INDEX idx_destinations_category ON public.destinations(category);
CREATE INDEX idx_destinations_weather ON public.destinations(weather_category);
CREATE INDEX idx_destinations_budget ON public.destinations(budget);
