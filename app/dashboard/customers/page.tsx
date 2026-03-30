import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import { Users, ShoppingBag, DollarSign, ShieldCheck } from 'lucide-react';
import RoleSelector from './RoleSelector';

export default async function UserManagementPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth');
  }

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  const isAdmin = profile?.role === 'admin';
  const isManager = profile?.role === 'manager';

  if (!isAdmin && !isManager) {
    redirect('/dashboard');
  }

  // Fetch ALL users and their order summaries
  const { data: users, error } = await supabase
    .from('profiles')
    .select(`
      id,
      name,
      email,
      role,
      created_at,
      orders (
        id,
        total_price
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Failed to load users', error);
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-extrabold font-poppins text-gray-900 dark:text-white mb-2">User Management</h1>
        <p className="text-gray-500 dark:text-gray-400">View and manage roles for your store's user base.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600">
                <Users className="w-6 h-6" />
            </div>
            <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Users</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{users?.length || 0}</p>
            </div>
         </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">User</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Joined</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Role</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Orders</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 text-right">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {users && users.length > 0 ? (
                users.map((userData: any) => {
                  const totalSpent = userData.orders?.reduce((sum: number, o: any) => sum + Number(o.total_price), 0) || 0;
                  const orderCount = userData.orders?.length || 0;

                  return (
                    <tr key={userData.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/40 dark:to-blue-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400 font-bold">
                            {userData.name?.charAt(0) || userData.email?.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                              {userData.name || 'Anonymous'}
                              {userData.role !== 'customer' && <ShieldCheck className="w-3.5 h-3.5 text-purple-500" />}
                            </p>
                            <p className="text-[10px] text-gray-500">{userData.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-600 dark:text-gray-400">
                        {new Date(userData.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                         <RoleSelector 
                            userId={userData.id} 
                            currentRole={userData.role} 
                            isAdmin={isAdmin && userData.id !== user.id} 
                         />
                      </td>
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-1.5 text-gray-900 dark:text-white font-medium text-xs">
                            <ShoppingBag className="w-3.5 h-3.5 text-gray-400" />
                            {orderCount}
                         </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                         <div className="flex items-center justify-end gap-1 text-purple-600 dark:text-purple-400 font-black text-sm tracking-tight">
                            <DollarSign className="w-3 h-3" strokeWidth={3} />
                            {totalSpent.toFixed(2)}
                         </div>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
