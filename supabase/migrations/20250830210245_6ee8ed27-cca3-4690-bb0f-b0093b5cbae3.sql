-- Add user_id column to documents table for proper ownership
ALTER TABLE public.documents 
ADD COLUMN user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Create index for better performance on user-based queries
CREATE INDEX idx_documents_user_id ON public.documents(user_id);

-- Drop the overly permissive policy
DROP POLICY "Authenticated users can view documents" ON public.documents;

-- Create secure RLS policies that respect user ownership
CREATE POLICY "Users can view their own documents" 
ON public.documents 
FOR SELECT 
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own documents" 
ON public.documents 
FOR INSERT 
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own documents" 
ON public.documents 
FOR UPDATE 
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own documents" 
ON public.documents 
FOR DELETE 
TO authenticated
USING (auth.uid() = user_id);

-- Keep the service role policy for system operations (unchanged)
-- This allows backend processes to manage documents when needed