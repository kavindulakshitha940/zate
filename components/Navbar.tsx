'use client'

import Link from 'next/link';
import { useState, useEffect } from 'react';
import AuthModal from './AuthModal';
import { createClient } from '@/utils/supabase/client';
import { logout } from '@/app/auth/actions';
import { useCart } from './CartProvider';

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
  const supabase = createClient();

  useEffect(() => {
    // Fetch initial user
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    fetchUser();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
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

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-gray-200/20 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 font-poppins">
              Zate
            </span>
          </Link>
          <div className="hidden md:flex gap-6">
            <Link href="/products" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">Products</Link>
            <Link href="/categories" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">Categories</Link>
            <Link href="/vendors" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">Vendors</Link>
            <Link href="/vendors/products/new" className="text-sm font-bold text-purple-600 dark:text-purple-400 hover:text-purple-500 transition-colors">Sell</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative p-2 text-gray-500 hover:text-purple-500 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <CartBadge />
            </Link>

            {user ? (
              <>
                <div className="flex items-center gap-3 ml-2 border border-gray-200 dark:border-gray-800 rounded-full py-1.5 px-3">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 text-white text-xs font-bold shadow-sm">
                    {(user.user_metadata?.full_name?.charAt(0) || user.email?.charAt(0) || 'U').toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 hidden sm:block truncate max-w-[120px]">
                    {user.user_metadata?.full_name || user.email?.split('@')[0]}
                  </span>
                  <div className="w-px h-4 bg-gray-200 dark:bg-gray-800 mx-1"></div>
                  <Link href="/dashboard" className="text-xs font-medium text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    Dashboard
                  </Link>
                  <div className="w-px h-4 bg-gray-200 dark:bg-gray-800 mx-1"></div>
                  <button onClick={async () => {
                    await supabase.auth.signOut();
                    window.location.reload();
                  }} type="button" className="text-xs font-medium text-gray-500 hover:text-red-500 transition-colors">
                    Logout
                  </button>
                </div>
              </>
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
