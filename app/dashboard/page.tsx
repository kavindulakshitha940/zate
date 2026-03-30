import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';


export default async function DashboardOverview() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth');
  }

  // Fetch Profile first to check role
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
  const isAdmin = ['admin', 'manager'].includes(profile?.role || '');

  let stats = {
    totalOrders: 0,
    totalRevenue: 0,
    avgOrderValue: 0,
    totalProducts: 0,
    label: isAdmin ? 'Total Revenue' : 'Total Spent',
    orderLabel: isAdmin ? 'Store Orders' : 'My Orders'
  };

  if (isAdmin) {
    // Store-wide stats
    const { data: allOrders } = await supabase.from('orders').select('total_price');
    stats.totalOrders = allOrders?.length || 0;
    stats.totalRevenue = allOrders?.reduce((sum, order) => sum + Number(order.total_price), 0) || 0;
    stats.avgOrderValue = stats.totalOrders > 0 ? stats.totalRevenue / stats.totalOrders : 0;
    
    const { count } = await supabase.from('products').select('*', { count: 'exact', head: true });
    stats.totalProducts = count || 0;
  } else {
    // Personal stats
    const { data: myOrders } = await supabase.from('orders').select('total_price').eq('user_id', user.id);
    stats.totalOrders = myOrders?.length || 0;
    stats.totalRevenue = myOrders?.reduce((sum, order) => sum + Number(order.total_price), 0) || 0;
    stats.avgOrderValue = stats.totalOrders > 0 ? stats.totalRevenue / stats.totalOrders : 0;
  }

  // Fetch recent orders for Admin
  let recentOrders: any[] = [];
  if (isAdmin) {
    const { data } = await supabase
      .from('orders')
      .select('id, created_at, total_price, status, profiles(name)')
      .order('created_at', { ascending: false })
      .limit(5);
    recentOrders = data || [];
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold font-poppins text-gray-900 dark:text-white tracking-tight">
            Welcome back, <span className="text-purple-600">{user.user_metadata?.full_name?.split(' ')[0] || 'User'}</span>!
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">
            Here is what's happening with your {isAdmin ? 'store' : 'account'} today.
          </p>
        </div>
        {!isAdmin && (
           <Link href="/products" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-purple-500/20 active:scale-95 text-sm">
              Keep Shopping
           </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500" />
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stats.orderLabel}</p>
          <p className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-br from-purple-600 to-blue-500">
            {stats.totalOrders}
          </p>
        </div>
        
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500" />
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stats.label}</p>
          <p className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-br from-blue-600 to-purple-500">
            ${stats.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500" />
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Avg. Order Value</p>
           <p className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-br from-emerald-500 to-teal-500">
             ${stats.avgOrderValue.toFixed(2)}
           </p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500" />
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{isAdmin ? 'Live Products' : 'Account Role'}</p>
          <div className="flex items-center gap-3">
            <p className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter">
              {isAdmin ? stats.totalProducts : profile?.role || 'Customer'}
            </p>
            {isAdmin && <span className="bg-green-100 text-green-600 text-[10px] px-2 py-1 rounded-full font-black uppercase">Active</span>}
          </div>
        </div>
      </div>

      {isAdmin && (
        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <h3 className="font-extrabold text-xl font-poppins text-gray-900 dark:text-white">Recent Sales</h3>
            <Link href="/dashboard/orders/manage" className="text-sm font-bold text-purple-600 hover:text-purple-700 transition-colors">
              View All Orders →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 dark:bg-gray-800/50 text-xs font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100 dark:border-gray-800">
                  <th className="px-8 py-4">Order ID</th>
                  <th className="px-8 py-4">Customer</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/30 dark:hover:bg-gray-800/20 transition-colors">
                    <td className="px-8 py-4 font-mono text-xs text-gray-500">#{order.id.split('-')[0]}</td>
                    <td className="px-8 py-4 font-bold text-gray-900 dark:text-white">{order.profiles?.name || 'Guest'}</td>
                    <td className="px-8 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-4 text-right font-black text-gray-900 dark:text-white">${Number(order.total_price).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

import Link from 'next/link'; // Moved link to bottom but usually it should be top.
