'use client'

import { useState } from 'react';
import { logout } from '@/app/auth/actions';
import { LogOut, Loader2 } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

export default function LogoutSidebarButton() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const supabase = createClient();

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      // 1. Sign out on client first
      await supabase.auth.signOut();
      
      // 2. Call server action to clear cookies
      await logout();
      
      // 3. Force full redirect for a clean slate
      window.location.href = '/auth';
    } catch (err) {
      console.error('Logout failed:', err);
      setIsLoggingOut(false);
    }
  }

  return (
    <button 
      disabled={isLoggingOut}
      onClick={handleLogout}
      className="mt-4 flex items-center justify-between w-full px-4 py-3 rounded-xl font-bold text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all group disabled:opacity-50"
    >
      <span className="flex items-center gap-3">
        {isLoggingOut ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />}
        Logout
      </span>
    </button>
  );
}
