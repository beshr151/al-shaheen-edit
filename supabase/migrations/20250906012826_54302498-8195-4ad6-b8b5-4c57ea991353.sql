-- Step 3: تأمين التخزين في Supabase
-- Create storage_admins table for admin access control
CREATE TABLE IF NOT EXISTS public.storage_admins (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Enable RLS on storage.objects if not already enabled
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "public read Public" ON storage.objects;
DROP POLICY IF EXISTS "admins insert Public" ON storage.objects;
DROP POLICY IF EXISTS "admins update Public" ON storage.objects;
DROP POLICY IF EXISTS "admins delete Public" ON storage.objects;

-- Create new secure policies for Public bucket
-- Allow everyone to read files in Public bucket
CREATE POLICY "public read Public"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'Public');

-- Allow only admins to insert files
CREATE POLICY "admins insert Public"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'Public' AND auth.uid() IN (SELECT user_id FROM public.storage_admins));

-- Allow only admins to update files
CREATE POLICY "admins update Public"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'Public' AND auth.uid() IN (SELECT user_id FROM public.storage_admins))
WITH CHECK (bucket_id = 'Public' AND auth.uid() IN (SELECT user_id FROM public.storage_admins));

-- Allow only admins to delete files
CREATE POLICY "admins delete Public"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'Public' AND auth.uid() IN (SELECT user_id FROM public.storage_admins));

-- Step 4: إنشاء جدول leads بسياسة إدخال فقط
-- Create leads table for contact form submissions
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name TEXT CHECK (char_length(name) BETWEEN 2 AND 80),
  phone TEXT CHECK (char_length(phone) BETWEEN 5 AND 25),
  company TEXT,
  email TEXT CHECK (position('@' IN COALESCE(email,'')) > 1),
  service TEXT,
  message TEXT CHECK (char_length(message) <= 2000),
  source TEXT,
  ua TEXT
);

-- Enable RLS on leads table
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "leads insert all" ON public.leads;
DROP POLICY IF EXISTS "leads no select" ON public.leads;
DROP POLICY IF EXISTS "leads no update" ON public.leads;
DROP POLICY IF EXISTS "leads no delete" ON public.leads;
DROP POLICY IF EXISTS "leads admins read" ON public.leads;

-- Allow anyone to insert leads (for contact form)
CREATE POLICY "leads insert all"
ON public.leads FOR INSERT
TO public
WITH CHECK (TRUE);

-- Deny all read access by default
CREATE POLICY "leads no select"
ON public.leads FOR SELECT
TO public
USING (FALSE);

-- Deny all updates by default
CREATE POLICY "leads no update"
ON public.leads FOR UPDATE
TO public
USING (FALSE)
WITH CHECK (FALSE);

-- Deny all deletes by default
CREATE POLICY "leads no delete"
ON public.leads FOR DELETE
TO public
USING (FALSE);

-- Allow admins to read leads
CREATE POLICY "leads admins read"
ON public.leads FOR SELECT
TO authenticated
USING (auth.uid() IN (SELECT user_id FROM public.storage_admins));