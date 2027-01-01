-- ============================================================================
-- KAIZEN — Supabase Auth Trigger, Row Level Security (RLS) & Storage Policies
-- Run once in Supabase SQL Editor AFTER applying Drizzle migrations.
-- Safe to re-run (idempotent where possible).
-- ============================================================================

-- 1. Link profiles.id to auth.users(id) with cascade delete
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'profiles_id_auth_users_fk'
  ) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_id_auth_users_fk
      FOREIGN KEY (id) REFERENCES auth.users (id) ON DELETE CASCADE;
  END IF;
END $$;

-- 2. Auto-create a profiles row + default daily_targets whenever a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, timezone)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'display_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data ->> 'timezone', 'Asia/Kolkata')
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.daily_targets (user_id, effective_from)
  VALUES (NEW.id, CURRENT_DATE)
  ON CONFLICT (user_id, effective_from) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 3. Enable RLS on all user-owned tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_targets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_template_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.foods ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meal_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hydration_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weight_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_measurements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recovery_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.step_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_sessions ENABLE ROW LEVEL SECURITY;

-- 4. Profiles policy (uses id = auth.uid())
DROP POLICY IF EXISTS "Users manage own profile" ON public.profiles;
CREATE POLICY "Users manage own profile"
  ON public.profiles FOR ALL
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- 5. Exercises policy (global seeded rows readable by all authenticated users)
DROP POLICY IF EXISTS "Read global or own exercises" ON public.exercises;
CREATE POLICY "Read global or own exercises"
  ON public.exercises FOR SELECT
  USING (user_id IS NULL OR auth.uid() = user_id);

DROP POLICY IF EXISTS "Insert own exercises" ON public.exercises;
CREATE POLICY "Insert own exercises"
  ON public.exercises FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Update own exercises" ON public.exercises;
CREATE POLICY "Update own exercises"
  ON public.exercises FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Delete own exercises" ON public.exercises;
CREATE POLICY "Delete own exercises"
  ON public.exercises FOR DELETE
  USING (auth.uid() = user_id);

-- 6. Standard user_id = auth.uid() policy for every other user-owned table
DO $$
DECLARE
  tbl text;
  user_tables text[] := ARRAY[
    'cycles',
    'daily_targets',
    'milestones',
    'habits',
    'habit_logs',
    'workout_templates',
    'workout_template_exercises',
    'workout_sessions',
    'workout_sets',
    'foods',
    'meal_logs',
    'hydration_logs',
    'weight_logs',
    'body_measurements',
    'progress_photos',
    'recovery_logs',
    'step_logs',
    'activity_sessions'
  ];
BEGIN
  FOREACH tbl IN ARRAY user_tables LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Users manage own rows" ON public.%I;', tbl);
    EXECUTE format(
      'CREATE POLICY "Users manage own rows" ON public.%I FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);',
      tbl
    );
  END LOOP;
END $$;

-- 7. Private Supabase Storage bucket for compressed WebP progress photos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'progress-photos',
  'progress-photos',
  FALSE,
  2097152, -- 2 MB hard cap (compressed WebP uploads target 100-200 KB)
  ARRAY['image/webp', 'image/jpeg', 'image/png']
)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS: users can only read/write/delete inside their own {user_id}/ folder
DROP POLICY IF EXISTS "Users read own progress photos" ON storage.objects;
CREATE POLICY "Users read own progress photos"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'progress-photos'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "Users upload own progress photos" ON storage.objects;
CREATE POLICY "Users upload own progress photos"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'progress-photos'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "Users delete own progress photos" ON storage.objects;
CREATE POLICY "Users delete own progress photos"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'progress-photos'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
