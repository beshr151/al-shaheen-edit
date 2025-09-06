-- Enable Row Level Security on the documents table
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- Create policies for document access
-- Policy 1: Allow authenticated users to view all documents (for search functionality)
CREATE POLICY "Authenticated users can view documents" 
ON public.documents 
FOR SELECT 
TO authenticated
USING (true);

-- Policy 2: Only allow service role to insert/update/delete documents
-- This ensures only backend processes can manage document content
CREATE POLICY "Service role can manage documents" 
ON public.documents 
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- Alternative: If you want user-specific document access, uncomment below and add user_id column:
-- ALTER TABLE public.documents ADD COLUMN user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;
-- CREATE POLICY "Users can view their own documents" ON public.documents FOR SELECT USING (auth.uid() = user_id);
-- CREATE POLICY "Users can insert their own documents" ON public.documents FOR INSERT WITH CHECK (auth.uid() = user_id);