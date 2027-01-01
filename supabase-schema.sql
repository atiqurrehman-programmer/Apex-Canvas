-- Run this SQL inside your Supabase SQL Editor
-- Compatible with Clerk JWT Integration (sub claim = Clerk User ID)

CREATE TABLE IF NOT EXISTS public.paintings (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  sku TEXT NOT NULL,
  title TEXT NOT NULL,
  artist TEXT DEFAULT '',
  category TEXT DEFAULT 'Abstract',
  medium TEXT DEFAULT 'Oil on Canvas',
  width_in NUMERIC(8,2) NOT NULL DEFAULT 24,
  height_in NUMERIC(8,2) NOT NULL DEFAULT 36,
  width_cm NUMERIC(8,2) GENERATED ALWAYS AS (ROUND(width_in * 2.54, 1)) STORED,
  height_cm NUMERIC(8,2) GENERATED ALWAYS AS (ROUND(height_in * 2.54, 1)) STORED,
  price NUMERIC(12,2) NOT NULL DEFAULT 0,
  currency TEXT DEFAULT 'PKR',
  status TEXT DEFAULT 'Available' CHECK (status IN ('Available', 'Reserved', 'Sold')),
  qty INTEGER DEFAULT 1,
  rating NUMERIC(3,1) DEFAULT 4.9,
  frame TEXT DEFAULT 'sage',
  image_url TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.paintings ENABLE ROW LEVEL SECURITY;

-- Policy: Each Clerk user can only read/write their own paintings
CREATE POLICY "Users manage own paintings"
ON public.paintings
FOR ALL
USING (auth.jwt() ->> 'sub' = user_id)
WITH CHECK (auth.jwt() ->> 'sub' = user_id);
