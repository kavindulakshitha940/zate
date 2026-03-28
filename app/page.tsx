import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import ProductCard from '@/components/ProductCard';

export default async function Home() {
  const supabase = await createClient();
  const { data: featuredProducts } = await supabase
    .from('products')
    .select('*')
    .limit(4)
    .order('created_at', { ascending: false });

  return (
    <div className="relative flex flex-col min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-background">
      
      {/* Hero Section */}
      <div className="relative w-full flex flex-col items-center justify-center py-32 px-4">
        <div className="absolute inset-x-0 top-0 -z-10 transform-gpu overflow-hidden blur-3xl opacity-30" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-purple-500 to-blue-400 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }} />
        </div>
        
        <div className="mx-auto max-w-2xl text-center text-foreground z-10">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-foreground/70 ring-1 ring-gray-900/10 dark:ring-white/10 hover:ring-gray-900/20 dark:hover:ring-white/20 transition-all font-inter">
              Announcing our brand new vendor tools.{' '}
              <Link href="/vendors/register" className="font-semibold text-purple-600 dark:text-purple-400">
                <span className="absolute inset-0" aria-hidden="true" />
                Read more <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl font-poppins text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400 pb-2">
            The marketplace for the modern internet.
          </h1>
          <p className="mt-6 text-lg leading-8 text-foreground/70 font-inter max-w-xl mx-auto">
            Zate integrates vendors, buyers, and creators into a single unified platform. 
            Discover premium products, set up an advanced storefront, and track analytics in real time.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/products"
              className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-8 py-3.5 text-sm font-semibold text-white shadow-xl hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
            >
              Start Shopping
            </Link>
            <Link href="/vendors" className="text-sm font-semibold leading-6 text-foreground hover:text-purple-500 transition-colors flex items-center gap-2 group">
              Explore Vendors <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Featured Products Section */}
      <div className="w-full max-w-7xl px-4 py-24 z-10">
        <div className="flex justify-between items-end mb-10 border-b border-gray-200 dark:border-gray-800 pb-4">
          <div>
            <h2 className="text-3xl font-bold font-poppins">Featured Products</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Check out the latest arrivals on Zate.</p>
          </div>
          <Link href="/products" className="text-purple-600 dark:text-purple-400 font-medium hover:underline">
            View all →
          </Link>
        </div>
        
        {featuredProducts && featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-200/50 dark:border-gray-800/50">
            <p className="text-gray-500">Products will appear here once vendors start posting!</p>
          </div>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-3xl opacity-20" aria-hidden="true">
         <div className="relative right-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-400 to-purple-500 sm:right-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }} />
      </div>
    </div>
  );
}
