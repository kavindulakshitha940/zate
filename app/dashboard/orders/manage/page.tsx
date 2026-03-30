import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import { updateOrderStatus } from '../actions';
import OrderStatusDropdown from '@/components/OrderStatusDropdown';

export default async function ManageOrdersPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth');
  }

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (!['admin', 'manager'].includes(profile?.role || '')) {
    redirect('/dashboard');
  }

  // Fetch all orders
  const { data: orders, error } = await supabase
    .from('orders')
    .select(`
      *,
      profiles (
        name,
        email
      ),
      order_items (
        id,
        quantity,
        price,
        products (
          id,
          title,
          image_url
        )
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Failed to load all orders', error);
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-extrabold font-poppins text-gray-900 dark:text-white mb-2">Manage Orders</h1>
        <p className="text-gray-500 dark:text-gray-400">View and update statuses for all store orders.</p>
      </div>

      {!orders || orders.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-12 text-center">
          <p className="text-gray-500">No orders found in the system.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.map((order: any) => (
            <div key={order.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
               {/* Order Header */}
               <div className="bg-gray-50 dark:bg-gray-900/50 p-6 border-b border-gray-200 dark:border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm scale-95 origin-left">
                  <div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-1">Customer</p>
                    <p className="font-bold text-gray-900 dark:text-white">{order.profiles?.name || 'Guest'}</p>
                    <p className="text-xs text-gray-500">{order.profiles?.email}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-1">Placed On</p>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-1">Total</p>
                    <p className="font-bold text-gray-900 dark:text-white text-lg">${Number(order.total_price).toFixed(2)}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <OrderStatusDropdown orderId={order.id} currentStatus={order.status} />
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6 bg-white dark:bg-gray-900/40">
                <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                  {order.order_items.map((item: any) => (
                    <li key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-center gap-6">
                      <div className="relative w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden flex-shrink-0">
                        {item.products?.image_url ? (
                          <Image src={item.products.image_url} alt="Product Image" fill className="object-cover" />
                        ) : (
                           <div className="absolute inset-0 flex items-center justify-center text-[10px] text-gray-400">No Img</div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-gray-900 dark:text-white line-clamp-1">
                          {item.products?.title || 'Unknown Product'}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Qty: {item.quantity}  <span className="mx-2">|</span>  ${Number(item.price).toFixed(2)} each
                        </p>
                      </div>
                      <div className="font-bold text-gray-900 dark:text-white">
                        ${(item.quantity * Number(item.price)).toFixed(2)}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
