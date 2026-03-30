import Link from 'next/link'
import Image from 'next/image'
import AddToCartButton from './AddToCartButton'

interface ProductProps {
  product: {
    id: string
    title: string
    price: number
    image_url: string
    images?: string[]
    category: string
  }
}

export default function ProductCard({ product }: ProductProps) {
  const thumbnail = product.images?.[0] || product.image_url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2000&auto=format&fit=crop';
  
  return (
    <Link href={`/products/${product.id}`} className="group flex flex-col rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      <div className="relative aspect-square w-full mb-4 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
        <Image
          src={thumbnail} 
          alt={product.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="flex flex-col flex-1">
        <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1 uppercase tracking-wider">{product.category}</span>
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 line-clamp-1 group-hover:text-purple-500 transition-colors font-poppins">{product.title}</h3>
        <div className="mt-2 flex items-end justify-between">
          <p className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400">
            ${product.price.toFixed(2)}
          </p>
          <AddToCartButton product={product} isSmall />
        </div>
      </div>
    </Link>
  )
}
