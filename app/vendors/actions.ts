'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createProduct(formData: FormData) {
  const supabase = await createClient()

  // 1. Authenticate the user
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'You must be logged in to create a product.' }
  }

  // 2. Extract and validate form data
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const category = formData.get('category') as string
  const stock = parseInt(formData.get('stock') as string)
  const imageFile = formData.get('image') as File

  if (!title || !price || !imageFile) {
    return { error: 'Please fill out all required fields.' }
  }

  let imageUrl = ''

  // 3. Handle image upload if a file was provided
  if (imageFile.size > 0) {
    const fileExt = imageFile.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `products/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(filePath, imageFile)

    if (uploadError) {
      console.error('Upload error:', uploadError)
      return { error: 'Failed to upload image. Please ensure the bucket "product-images" exists and is public.' }
    }

    // Get the public URL of the uploaded image
    const { data: publicUrlData } = supabase.storage
      .from('product-images')
      .getPublicUrl(filePath)

    imageUrl = publicUrlData.publicUrl
  }

  // 4. Insert product data into the database
  const { error: insertError } = await supabase
    .from('products')
    .insert({
      title,
      description,
      price,
      image_url: imageUrl,
      category,
      stock,
      vendor_id: user.id,
    })

  if (insertError) {
    console.error('Database error:', insertError)
    return { error: insertError.message }
  }

  // 5. Revalidate and redirect
  revalidatePath('/products')
  redirect('/products')
}
