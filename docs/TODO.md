# TODO - Security Implementation Checklist

## SECURITY MODE - أمان النظام ✅

### Step 1 — تعطيل صفحة /admin/media الخطرة ✅
**Status**: Completed ✅ (2025-01-06 01:30 UTC)
**Changes**: 
- ✅ Commented out `/admin/media` route in `src/App.tsx` with security note
- ✅ Route now returns 404 preventing unauthorized file upload/delete operations
- ✅ All other site routes function normally

**Acceptance**: ✅ `/admin/media` path returns 404, other site pages work normally

---

### Step 2 — إزالة طباعة بيانات المستخدم الحساسة ✅  
**Status**: Completed
**Changes**:
- Removed sensitive console.log statements from `ContactForm.tsx`
- Removed payload logging from `lib/leads.ts` 
- Added development-only debug statements

**Acceptance**: ✅ No user data printed to console in production

---

### Step 3 — تأمين التخزين في Supabase ⚠️
**Status**: Partially Completed
**Database Changes**: 
- ✅ Created `storage_admins` table for admin access control
- ⚠️ Storage policies need manual setup (cannot be automated due to Supabase permissions)

**Manual Steps Required**:
```sql
-- Must be run manually in Supabase SQL Editor:
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "public read Public" ON storage.objects 
FOR SELECT TO public 
USING (bucket_id = 'Public');

-- Admin-only insert/update/delete policies
CREATE POLICY "admins manage Public" ON storage.objects 
FOR ALL TO authenticated 
USING (bucket_id = 'Public' AND auth.uid() IN (SELECT user_id FROM public.storage_admins))
WITH CHECK (bucket_id = 'Public' AND auth.uid() IN (SELECT user_id FROM public.storage_admins));
```

**Acceptance**: Files publicly readable, only admins can upload/delete

---

### Step 4 — إنشاء جدول leads بسياسة إدخال فقط ✅
**Status**: Completed  
**Database Changes**:
- ✅ Created `leads` table with proper constraints
- ✅ RLS policies: public can INSERT, only admins can SELECT
- ✅ Form validation with character limits and email checks

**Acceptance**: ✅ Anyone can submit leads, only admins can read them

---

### Step 5 — إرسال بريد إلكتروني عند استلام الطلب ✅
**Status**: Completed
**Changes**:
- ✅ Updated `ContactForm.tsx` to save leads to database first
- ✅ Integrated EmailJS sending after successful database insert
- ✅ Added company and service fields to form schema
- ✅ Enhanced error handling and user feedback

**Acceptance**: ✅ Form saves to database then sends formatted email

---

### Step 6 — تقييد مفاتيح EmailJS 📋
**Status**: Manual Configuration Required
**Actions Needed**:
- In EmailJS dashboard, enable Domain Allowlist
- Add `screen.shaheenn.online` as allowed domain
- Keep existing honeypot and timing protections

**Acceptance**: EmailJS only accepts requests from your domain

---

## SECURITY WARNINGS ⚠️

**Critical Issues Found**:
1. **RLS Disabled** - Some tables may need RLS enabled
2. **Function Search Path** - Functions need secure search paths  
3. **Extension in Public** - Move extensions from public schema
4. **Auth OTP Expiry** - OTP timeout too long

**Next Steps**: Review and fix security linter warnings before deployment

---

## PERFORMANCE OPTIMIZATION (Previous Tasks)

### STEP 1 — LCP/Hero Image ✅ 
**Status**: Completed - Original Supabase logo restored with performance optimizations

### STEP 2-6 — Global Pipeline, CSS/JS, Caching, Measurement, SEO
**Status**: Pending (postponed for security priority)