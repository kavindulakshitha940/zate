import ProductForm from '@/components/ProductForm';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';

export default async function NewProductPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth');
  }

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  
  if (!['admin', 'manager'].includes(profile?.role || '')) {
    redirect('/dashboard');
  }

  return <ProductForm />;
}
