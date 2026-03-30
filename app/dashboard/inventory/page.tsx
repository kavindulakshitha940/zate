import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { AlertCircle, Package, ArrowRight, TrendingDown } from 'lucide-react';

export default async function InventoryPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth');
  }

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (!['admin', 'manager'].includes(profile?.role || '')) {
    redirect('/dashboard');
  }

  // Fetch all products with stock information
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('stock', { ascending: true });

  if (error) {
    console.error('Failed to load inventory', error);
  }

  const lowStockThreshold = 10;
  const outOfStock = products?.filter(p => p.stock === 0) || [];
  const lowStock = products?.filter(p => p.stock > 0 && p.stock <= lowStockThreshold) || [];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-poppins text-gray-900 dark:text-white mb-2">Inventory Management</h1>
          <p className="text-gray-500 dark:text-gray-400">Track and manage stock levels for all products.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-2xl border border-red-100 dark:border-red-900/30 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/40 flex items-center justify-center text-red-600 dark:text-red-400">
                <AlertCircle className="w-6 h-6" />
            </div>
            <div>
                <p className="text-xs font-bold text-red-600/60 dark:text-red-400/60 uppercase tracking-widest">Out of Stock</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">{outOfStock.length}</p>
            </div>
         </div>
         <div className="bg-orange-50 dark:bg-orange-900/10 p-6 rounded-2xl border border-orange-100 dark:border-orange-900/30 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/40 flex items-center justify-center text-orange-600 dark:text-orange-400">
                <TrendingDown className="w-6 h-6" />
            </div>
            <div>
                <p className="text-xs font-bold text-orange-600/60 dark:text-orange-400/60 uppercase tracking-widest">Low Stock Alerts</p>
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{lowStock.length}</p>
            </div>
         </div>
          <div className="bg-purple-50 dark:bg-purple-900/10 p-6 rounded-2xl border border-purple-100 dark:border-purple-900/30 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400">
                <Package className="w-6 h-6" />
            </div>
            <div>
                <p className="text-xs font-bold text-purple-600/60 dark:text-purple-400/60 uppercase tracking-widest">Total SKUs</p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{products?.length || 0}</p>
            </div>
         </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Product</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Category</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 text-center">Stock Level</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {products && products.length > 0 ? (
                products.map((product: any) => {
                  const isOutOfStock = product.stock === 0;
                  const isLowStock = product.stock > 0 && product.stock <= lowStockThreshold;

                  return (
                    <tr key={product.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-4">
                           <div className="relative w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 overflow-hidden flex-shrink-0 animate-pulse-slow">
                              {product.image_url ? (
                                <Image src={product.image_url} alt="Product Image" fill className="object-cover" />
                              ) : (
                                <Package className="w-5 h-5 absolute inset-0 m-auto text-gray-400" />
                              )}
                           </div>
                           <div className="flex-1">
                             <p className="font-bold text-gray-900 dark:text-white line-clamp-1">{product.title}</p>
                             <p className="text-[10px] text-gray-500 font-mono tracking-tighter">ID: {product.id.slice(0, 8)}</p>
                           </div>
                         </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400 italic">
                          {product.category || 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                         <div className={`p-2 rounded-xl inline-block min-w-[80px] font-bold ${
                           isOutOfStock ? 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400' :
                           isLowStock ? 'bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400' :
                           'bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400'
                         }`}>
                           {product.stock}
                         </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                         <Link href={`/dashboard/products/${product.id}/edit`} className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 dark:text-purple-400 hover:gap-3 transition-all">
                            Update Stock <ArrowRight className="w-3.5 h-3.5" />
                         </Link>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-20 text-center text-gray-500 font-medium">
                    No products in inventory.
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
