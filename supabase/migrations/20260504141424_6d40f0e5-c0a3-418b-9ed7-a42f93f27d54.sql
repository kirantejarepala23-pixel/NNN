ALTER TABLE public.destinations ADD CONSTRAINT destinations_name_state_unique UNIQUE (name, state);
ALTER TABLE public.destinations ADD COLUMN IF NOT EXISTS indian_fee text DEFAULT 'Free';
ALTER TABLE public.destinations ADD COLUMN IF NOT EXISTS foreigner_fee text DEFAULT 'Free';
ALTER TABLE public.destinations ADD COLUMN IF NOT EXISTS opening_time text DEFAULT '';
ALTER TABLE public.destinations ADD COLUMN IF NOT EXISTS closing_time text DEFAULT '';
ALTER TABLE public.sub_places ADD COLUMN IF NOT EXISTS indian_fee text DEFAULT 'Free';
ALTER TABLE public.sub_places ADD COLUMN IF NOT EXISTS foreigner_fee text DEFAULT 'Free';
ALTER TABLE public.sub_places ADD COLUMN IF NOT EXISTS opening_time text DEFAULT '';
ALTER TABLE public.sub_places ADD COLUMN IF NOT EXISTS closing_time text DEFAULT '';