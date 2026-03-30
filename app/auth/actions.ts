'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  // Validation
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    console.error('Missing Supabase environment variables');
    return { error: 'Server configuration error. Please check environment variables.', success: false, message: null };
  }

  const supabase = await createClient()

  const authData = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  console.log(`Attempting login for: ${authData.email}`);

  try {
    const { error } = await supabase.auth.signInWithPassword(authData)

    if (error) {
      console.error('Login error:', error.message);
      return { error: error.message, success: false, message: null }
    }

    revalidatePath('/', 'layout')
    return { success: true, message: null, error: null }
  } catch (err: any) {
    console.error('Server Action Fetch Error:', err);
    return { 
      error: `Connection to authentication server failed. Please try again. (${err.message || 'fetch failed'})`, 
      success: false, 
      message: null 
    }
  }
}

export async function signup(formData: FormData) {
  // Validation
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    console.error('Missing Supabase environment variables');
    return { error: 'Server configuration error. Please check environment variables.', success: false, message: null };
  }

  const supabase = await createClient()

  const signupData = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    options: {
      data: {
        role: 'customer',
        full_name: formData.get('full_name') as string || '',
      }
    }
  }

  console.log(`Attempting signup for: ${signupData.email}`);

  try {
    const { data, error } = await supabase.auth.signUp(signupData)

    if (error) {
      console.error('Signup error:', error.message);
      return { error: error.message, success: false, message: null, error_details: error }
    }

    revalidatePath('/', 'layout')
    
    // If no session exists, it means email confirmation is required.
    if (!data.session) {
      return { 
        success: true, 
        message: 'Registration successful! Please check your email to confirm your account.',
        error: null
      }
    }

    return { success: true, message: null, error: null }
  } catch (err: any) {
    console.error('Server Action Signup Fetch Error:', err);
    return { 
      error: `Connection to authentication server failed. Please try again. (${err.message || 'fetch failed'})`, 
      success: false, 
      message: null 
    }
  }
}

export async function logout() {
  const supabase = await createClient()
  const { error } = await supabase.auth.signOut()
  
  if (error) {
    return { error: error.message }
  }
  
  revalidatePath('/', 'layout')
  redirect('/auth')
}
export async function updateProfile(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Unauthorized', success: false }
  }

  const fullName = formData.get('full_name') as string

  // Update public.profiles
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ name: fullName })
    .eq('id', user.id)

  if (profileError) {
    return { error: profileError.message, success: false }
  }

  // Update auth.user metadata for consistency
  const { error: authError } = await supabase.auth.updateUser({
    data: { full_name: fullName }
  })

  if (authError) {
    return { error: authError.message, success: false }
  }

  revalidatePath('/dashboard/settings')
  return { success: true }
}
