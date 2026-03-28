import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';

export default async function DashboardOverview() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth');
  }

  // Fetch some quick stats
  const { data: orders } = await supabase
    .from('orders')
    .select('total_price')
    .eq('user_id', user.id);

  const totalOrders = orders?.length || 0;
  const totalSpent = orders?.reduce((sum, order) => sum + Number(order.total_price), 0) || 0;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-extrabold font-poppins text-gray-900 dark:text-white">
          Welcome back, {user.user_metadata?.full_name?.split(' ')[0] || 'User'}!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Here is what's happening with your account today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500 mb-1">Total Orders</p>
          <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
            {totalOrders}
          </p>
        </div>
        
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500 mb-1">Total Spent</p>
          <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
            ${totalSpent.toFixed(2)}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500 mb-1">Account Role</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white capitalize">
            {user.user_metadata?.role || 'Customer'}
          </p>
        </div>
      </div>
    </div>
  );
}
