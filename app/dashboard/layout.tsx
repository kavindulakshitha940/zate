import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import LogoutSidebarButton from '@/components/LogoutSidebarButton';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch role from profile for management links
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user?.id)
    .single();

  const isAdmin = ['admin', 'manager'].includes(profile?.role || '');

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-black/20">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-6 flex-shrink-0">
        <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white mb-6">
          {isAdmin ? 'Management' : 'Account'}
        </h2>
        <nav className="flex flex-col gap-2">
          <Link 
            href="/dashboard"
            className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            Overview
          </Link>
          
          {isAdmin && (
            <>
              <div className="my-4 border-t border-gray-100 dark:border-gray-800 pt-4 px-4 text-[10px] uppercase tracking-wider font-bold text-gray-400">
                Store Control
              </div>
              <Link 
                href="/dashboard/products"
                className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                Manage Products
              </Link>
              <Link 
                href="/dashboard/orders/manage"
                className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                Manage Orders
              </Link>
              <Link 
                href="/dashboard/customers"
                className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                Customers
              </Link>
              <Link 
                href="/dashboard/inventory"
                className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                Inventory
              </Link>
              <Link 
                href="/dashboard/categories"
                className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                Categories
              </Link>
            </>
          )}

          {!isAdmin && (
            <Link 
              href="/dashboard/orders"
              className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              My Orders
            </Link>
          )}
          
          <div className="my-4 border-t border-gray-100 dark:border-gray-800 pt-4 px-4 text-[10px] uppercase tracking-wider font-bold text-gray-400">
            Preferences
          </div>
          <Link 
            href="/dashboard/settings"
            className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            Account Settings
          </Link>
          {isAdmin && (
             <Link 
             href="/dashboard/settings/store"
             className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
           >
             Store Settings
           </Link>
          )}

          <div className="pt-4 mt-auto border-t border-gray-100 dark:border-gray-800">
            <LogoutSidebarButton />
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
