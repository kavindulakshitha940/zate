import { createClient } from '@/utils/supabase/server'
import ProductCard from '@/components/ProductCard'
import ProductSkeleton from '@/components/ProductSkeleton'
import ProductSearch from '@/components/ProductSearch'
import { Suspense } from 'react'

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight font-poppins mb-2">
            {category ? `${category} Collection` : 'Our Products'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            {category ? `Explore our finest selection of ${category.toLowerCase()} products.` : 'Discover our curated collection of premium items.'}
          </p>
        </div>
        
        {/* Simple Filters implementation mapping to query params via Link or Form */}
        <div className="flex gap-4 w-full md:w-auto mt-4 md:mt-0">
          <ProductSearch />
        </div>
      </div>

      <Suspense fallback={
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 opacity-30 pointer-events-none transition-opacity">
          {Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)}
        </div>
      }>
        <ProductGrid category={category} query={q} />
      </Suspense>
    </div>
  )
}

async function ProductGrid({ category, query }: { category?: string, query?: string }) {
  const supabase = await createClient()
  
  let dbQuery = supabase.from('products').select('*').order('created_at', { ascending: false })
  
  if (category) {
    dbQuery = dbQuery.eq('category', category)
  }
  
  if (query) {
    dbQuery = dbQuery.ilike('title', `%${query}%`)
  }

  const { data: products, error } = await dbQuery

  if (error) {
    return <div className="p-4 bg-red-50 text-red-500 rounded-xl">Error fetching products: {error.message}</div>
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20 border border-gray-200 dark:border-gray-800 rounded-3xl">
        <h3 className="text-xl font-medium text-gray-500">No products found.</h3>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
