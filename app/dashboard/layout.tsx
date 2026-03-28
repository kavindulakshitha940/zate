import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-black/20">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-6 flex-shrink-0">
        <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white mb-6">Account</h2>
        <nav className="flex flex-col gap-2">
          <Link 
            href="/dashboard"
            className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            Overview
          </Link>
          <Link 
            href="/dashboard/orders"
            className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            My Orders
          </Link>
          <Link 
            href="/dashboard/settings"
            className="px-4 py-3 rounded-xl font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            Settings
          </Link>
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
