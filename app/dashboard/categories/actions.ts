'use server'

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function createCategory(name: string) {
  const supabase = await createClient();
  const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

  const { error } = await supabase.from('categories').insert({ name, slug });
  if (error) return { success: false, error: error.message };

  revalidatePath('/dashboard/categories');
  return { success: true };
}

export async function deleteCategory(id: string) {
  const supabase = await createClient();
  
  // Optional: Check if category is used in products
  const { data: category } = await supabase.from('categories').select('name').eq('id', id).single();
  if (category) {
    const { count } = await supabase.from('products').select('*', { count: 'exact', head: true }).eq('category', category.name);
    if (count && count > 0) {
      return { success: false, error: 'Cannot delete category while products are assigned to it.' };
    }
  }

  const { error } = await supabase.from('categories').delete().eq('id', id);
  if (error) return { success: false, error: error.message };

  revalidatePath('/dashboard/categories');
  return { success: true };
}

export async function updateCategory(id: string, name: string) {
  const supabase = await createClient();
  const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

  const { error } = await supabase.from('categories').update({ name, slug }).eq('id', id);
  if (error) return { success: false, error: error.message };

  revalidatePath('/dashboard/categories');
  return { success: true };
}
