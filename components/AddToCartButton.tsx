'use client'

import { useCart } from './CartProvider'

export default function AddToCartButton({ product, isSmall = false }: { product: any, isSmall?: boolean }) {
  const { addToCart } = useCart()

  return (
    <button
      onClick={(e) => {
        e.preventDefault(); // Prevents link navigation if inside a Link component
        addToCart(product);
      }}
      className={
        isSmall 
        ? "ml-auto rounded-full bg-gray-100 dark:bg-gray-800 p-2 text-gray-500 hover:bg-purple-100 hover:text-purple-600 dark:hover:bg-purple-900/30 transition-colors z-10 relative focus:outline-none"
        : "flex-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-purple-500/20 hover:scale-105 hover:shadow-purple-500/40 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50 disabled:hover:scale-100"
      }
      disabled={product.stock <= 0}
      title={product.stock <= 0 ? "Out of stock" : "Add to Cart"}
    >
      {isSmall ? (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
        </svg>
      ) : (
        'Add to Cart'
      )}
    </button>
  )
}
