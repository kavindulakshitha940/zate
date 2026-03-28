import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

export default async function MyOrdersPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth');
  }

  // Deeply fetch orders -> order_items -> products
  const { data: orders, error } = await supabase
    .from('orders')
    .select(`
      id,
      created_at,
      total_price,
      status,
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
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Failed to load orders', error);
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500';
      case 'paid': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500';
      case 'shipped': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-500';
      case 'delivered': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-500';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-extrabold font-poppins text-gray-900 dark:text-white mb-2">My Orders</h1>
        <p className="text-gray-500 dark:text-gray-400">View and track your previous purchases.</p>
      </div>

      {!orders || orders.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-12 text-center flex flex-col items-center justify-center">
          <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
          </svg>
          <h3 className="text-xl font-bold mb-2">No orders yet</h3>
          <p className="text-gray-500 max-w-sm mb-6">Looks like you haven't made any purchases yet. Start exploring our marketplace!</p>
          <Link href="/products" className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-6 py-3 text-sm font-semibold text-white hover:scale-105 transition-transform">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order: any) => (
            <div key={order.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
              {/* Order Header */}
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
                  <div>
                    <p className="text-gray-500 font-medium mb-0.5">Order Placed</p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 font-medium mb-0.5">Total</p>
                    <p className="font-semibold text-gray-900 dark:text-white">${Number(order.total_price).toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 font-medium mb-0.5">Order ID</p>
                    <p className="font-mono text-xs text-gray-600 dark:text-gray-400 mt-0.5">{order.id.split('-')[0]}</p>
                  </div>
                </div>
                <div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6">
                <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                  {order.order_items.map((item: any) => (
                    <li key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-center gap-6">
                      <div className="relative w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                        {item.products?.image_url ? (
                          <Image src={item.products.image_url} alt="Product Image" fill className="object-cover" />
                        ) : (
                           <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-400">No Img</div>
                        )}
                      </div>
                      <div className="flex-1">
                        <Link href={`/products/${item.products?.id}`} className="text-lg font-bold hover:text-purple-600 transition-colors line-clamp-1">
                          {item.products?.title || 'Unknown Product'}
                        </Link>
                        <p className="text-sm text-gray-500 mt-1">
                          Qty: {item.quantity}  <span className="mx-2">|</span>  ${Number(item.price).toFixed(2)} each
                        </p>
                      </div>
                      <div className="font-medium text-gray-900 dark:text-white">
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
