
-- Create sub_places table for attractions within each destination
CREATE TABLE public.sub_places (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  destination_id UUID NOT NULL REFERENCES public.destinations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '/placeholder.svg',
  lat DOUBLE PRECISION NOT NULL DEFAULT 0,
  lon DOUBLE PRECISION NOT NULL DEFAULT 0,
  entry_fee TEXT DEFAULT 'Free',
  timings TEXT DEFAULT '',
  rating NUMERIC(2,1) DEFAULT 4.0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.sub_places ENABLE ROW LEVEL SECURITY;

-- Public read policy
CREATE POLICY "Sub places are publicly readable"
  ON public.sub_places FOR SELECT USING (true);

-- Create index for fast lookups by destination
CREATE INDEX idx_sub_places_destination ON public.sub_places(destination_id);

-- Add luggage_tips and connectivity columns to destinations
ALTER TABLE public.destinations
  ADD COLUMN IF NOT EXISTS luggage_tips TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS has_internet BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS connectivity_note TEXT DEFAULT '';
