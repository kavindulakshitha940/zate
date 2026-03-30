'use server'

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function createProduct(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: 'Unauthorized' };
  }

  // Verify role from database
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (!['admin', 'manager'].includes(profile?.role || '')) {
    return { success: false, error: 'Insufficient permissions' };
  }

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const price = parseFloat(formData.get('price') as string);
  const images = formData.get('images') ? JSON.parse(formData.get('images') as string) : [];
  const image_url = images.length > 0 ? images[0] : (formData.get('image_url') as string || '');
  const category = formData.get('category') as string;
  const stock = parseInt(formData.get('stock') as string) || 0;

  if (!title || isNaN(price)) {
    return { success: false, error: 'Missing required fields' };
  }

  const { error } = await supabase.from('products').insert({
    title,
    description,
    price,
    images: images,
    image_url: image_url, // Fallback for single image usage
    category,
    stock,
    vendor_id: user.id
  });

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/dashboard/products');
  revalidatePath('/products');
  revalidatePath('/');

  return { success: true };
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { success: false, error: 'Unauthorized' };

  const { error } = await supabase.from('products').delete().eq('id', id);

  if (error) return { success: false, error: error.message };

  revalidatePath('/dashboard/products');
  revalidatePath('/products');
  return { success: true };
}

export async function updateProduct(id: string, formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { success: false, error: 'Unauthorized' };

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const price = parseFloat(formData.get('price') as string);
  const images = formData.get('images') ? JSON.parse(formData.get('images') as string) : [];
  const image_url = images.length > 0 ? images[0] : (formData.get('image_url') as string || '');
  const category = formData.get('category') as string;
  const stock = parseInt(formData.get('stock') as string) || 0;

  if (!title || isNaN(price)) {
    return { success: false, error: 'Missing required fields' };
  }

  const { error } = await supabase
    .from('products')
    .update({
      title,
      description,
      price,
      images,
      image_url,
      category,
      stock,
    })
    .eq('id', id);

  if (error) return { success: false, error: error.message };

  revalidatePath('/dashboard/products');
  revalidatePath('/products');
  revalidatePath(`/products/${id}`);
  revalidatePath('/');

  return { success: true };
}

export async function uploadImage(formData: FormData) {
  const supabase = await createClient();
  const file = formData.get('file') as File;
  if (!file) return { success: false, error: 'No file provided' };

  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random()}.${fileExt}`;
  const filePath = `${fileName}`;

  const { error } = await supabase.storage.from('products').upload(filePath, file);

  if (error) return { success: false, error: error.message };

  const { data: { publicUrl } } = supabase.storage.from('products').getPublicUrl(filePath);
  return { success: true, url: publicUrl };
}
