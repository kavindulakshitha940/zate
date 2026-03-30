'use client'

import { createClient } from '@/utils/supabase/client'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { useState, useEffect } from 'react'
import AddToCartButton from '@/components/AddToCartButton'
import { Loader2 } from 'lucide-react'

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState<string | null>(null);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    params.then(p => setId(p.id));
  }, [params]);

  useEffect(() => {
    if (!id) return;
    const supabase = createClient();
    async function fetchProduct() {
      const { data, error } = await supabase
        .from('products')
        .select('*, vendor:profiles(name)')
        .eq('id', id)
        .single();
      
      if (error || !data) {
        setProduct(null);
      } else {
        setProduct(data);
        const initialImage = data.images?.[0] || data.image_url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2000&auto=format&fit=crop';
        setActiveImage(initialImage);
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-10 h-10 animate-spin text-purple-600" />
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const gallery = product.images?.length > 0 ? product.images : [product.image_url].filter(Boolean);
  if (gallery.length === 0) gallery.push('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2000&auto=format&fit=crop');

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Image Gallery */}
        <div className="space-y-6">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-800 shadow-2xl transition-all duration-500">
            <Image
              src={activeImage || gallery[0]} 
              alt={product.title}
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              priority
            />
          </div>
          
          {gallery.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {gallery.map((img: string, i: number) => (
                <button 
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === img ? 'border-purple-600 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt={`${product.title} ${i}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-widest text-purple-500 uppercase mb-2">{product.category}</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-poppins text-gray-900 dark:text-white mb-4">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400">
              ${product.price.toFixed(2)}
            </p>
            {product.stock > 0 ? (
              <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                In Stock ({product.stock})
              </span>
            ) : (
              <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                Out of Stock
              </span>
            )}
          </div>
          
          <div className="w-full h-px bg-gray-200 dark:bg-gray-800 my-6"></div>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
            {product.description || 'No description provided.'}
          </p>

          <p className="text-sm text-gray-400 mb-8">
            Sold by: <span className="font-medium text-gray-900 dark:text-gray-100">{product.vendor?.name || 'Unknown Vendor'}</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <AddToCartButton product={product} />
            <button className="rounded-full border border-gray-300 dark:border-gray-700 px-8 py-4 text-base font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              Contact Vendor
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
