-- Add quiz_data JSONB column to profiles to store the new branching quiz results
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS quiz_data JSONB DEFAULT '{}'::jsonb;
