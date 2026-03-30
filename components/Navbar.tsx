'use client'

import Link from 'next/link';
import { useState, useEffect } from 'react';
import AuthModal from './AuthModal';
import { createClient } from '@/utils/supabase/client';
import { useCart } from './CartProvider';
import { logout } from '@/app/auth/actions';
import { LogOut, Loader2 } from 'lucide-react';

function CartBadge() {
  const { totalItems } = useCart();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => setMounted(true), []);
  
  if (!mounted || totalItems === 0) return null;
  
  return (
    <span className="absolute top-0 right-0 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900">
      {totalItems}
    </span>
  );
}

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalIsLogin, setModalIsLogin] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    // Fetch initial user and profile
    const fetchUserAndProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Fetch role from profiles table directly for accuracy
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();
        
        setUser({ ...user, role: profile?.role || 'customer' });
      } else {
        setUser(null);
        setIsLoggingOut(false);
      }
    };
    fetchUserAndProfile();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', session.user.id)
            .single();
          setUser({ ...session.user, role: profile?.role || 'customer' });
        } else {
          setUser(null);
          setIsLoggingOut(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [supabase]);

  const openLogin = () => {
    setModalIsLogin(true);
    setIsModalOpen(true);
  };

  const openSignup = () => {
    setModalIsLogin(false);
    setIsModalOpen(true);
  };

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      // 1. Sign out on client to trigger immediate UI update
      await supabase.auth.signOut();
      
      // 2. Call server action to clear session cookies
      await logout();
      
      // 3. Force full page reload/redirect for absolute clean state
      window.location.href = '/auth';
    } catch (err) {
      console.error('Logout failed:', err);
      setIsLoggingOut(false);
    }
  }

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-gray-200/20 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 group z-[60]">
            <span className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 font-poppins hover:opacity-80 transition-opacity">
              Zate
            </span>
          </Link>
          <div className="hidden md:flex gap-6">
            <Link href="/products" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">Products</Link>
            <Link href="/categories" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">Categories</Link>
            {['admin', 'manager'].includes(user?.role) && (
              <Link href="/dashboard" className="text-sm font-bold text-purple-600 dark:text-purple-400 hover:text-purple-500 transition-colors">Admin</Link>
            )}
          </div>
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative p-2 text-gray-500 hover:text-purple-500 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <CartBadge />
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                <Link href="/dashboard" className="flex items-center gap-3 border border-gray-200 dark:border-gray-800 rounded-full py-1.5 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all cursor-pointer">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 text-white text-xs font-bold shadow-sm">
                    {(user.user_metadata?.full_name?.charAt(0) || user.email?.charAt(0) || 'U').toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 hidden sm:block truncate max-w-[120px]">
                    {user.user_metadata?.full_name || user.email?.split('@')[0]}
                  </span>
                </Link>
                
                <button 
                  disabled={isLoggingOut}
                  onClick={handleLogout} 
                  type="button" 
                  className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-all disabled:opacity-50"
                  title="Logout"
                >
                  {isLoggingOut ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogOut className="w-5 h-5" />}
                </button>
              </div>
            ) : (
              <>
                <button onClick={openLogin} className="text-sm font-medium hover:text-purple-500 transition-colors">Login</button>
                <button onClick={openSignup} className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-4 py-2 text-sm font-medium text-white shadow-lg hover:shadow-purple-500/25 transition-all outline-none focus:ring-2 focus:ring-purple-500/50">
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      <AuthModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        defaultIsLogin={modalIsLogin} 
      />
    </>
  );
}
