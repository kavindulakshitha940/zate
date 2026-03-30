-- ========================================================
-- 1. Fix Check Constraint in Profiles Table
-- ========================================================
-- Drop the existing constraint (Supabase usually names it automatically or we check the error)
-- From the screenshot, the name is "profiles_role_check"
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_role_check;

-- Add the new constraint including 'manager'
ALTER TABLE public.profiles 
ADD CONSTRAINT profiles_role_check 
CHECK (role IN ('customer', 'vendor', 'admin', 'manager'));

-- ========================================================
-- 2. Grant Manager CRUD Access to Products
-- ========================================================
-- Drop old policies to replace them with updated 'manager' permissions
DROP POLICY IF EXISTS "Admins and Managers can insert products." ON public.products;
DROP POLICY IF EXISTS "Admins and Managers can update products." ON public.products;
DROP POLICY IF EXISTS "Admins and Managers can delete products." ON public.products;

-- Create Unified Manager CRUD Policies
CREATE POLICY "Manager Full CRUD on Products" 
ON public.products FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE public.profiles.id = auth.uid() 
    AND public.profiles.role IN ('admin', 'manager')
  )
);

-- ========================================================
-- 3. Grant Manager CRUD Access to Categories
-- ========================================================
-- Drop old category policy
DROP POLICY IF EXISTS "Admin manage" ON public.categories;

-- Create Unified Manager CRUD Policy for Categories
CREATE POLICY "Manager Full CRUD on Categories" 
ON public.categories FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE public.profiles.id = auth.uid() 
    AND public.profiles.role IN ('admin', 'manager')
  )
);

-- ========================================================
-- 4. Final Verify: Set the user as manager immediately
-- ========================================================
UPDATE public.profiles 
SET role = 'manager' 
WHERE id = '980d41f6-59e1-4766-987d-3e148fc16a27';
