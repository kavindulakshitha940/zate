'use client'

import { useCart } from '@/components/CartProvider'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart()
  const router = useRouter()

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-poppins mb-4">Your cart is empty</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
          Looks like you haven't added anything to your cart yet. Let's find something beautiful for you!
        </p>
        <Link href="/products" className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-8 py-3.5 text-sm font-semibold text-white shadow-xl hover:shadow-purple-500/30 hover:scale-105 transition-all">
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 lg:py-24 max-w-7xl">
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white font-poppins mb-10">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Cart Items */}
        <div className="lg:w-2/3 flex flex-col gap-6">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-6 p-4 md:p-6 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm transition-all hover:shadow-md">
              <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                {item.image_url ? (
                  <Image src={item.image_url} alt={item.title} fill className="object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">No Image</div>
                )}
              </div>
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Link href={`/products/${item.id}`} className="text-lg md:text-xl font-bold hover:text-purple-600 transition-colors line-clamp-2">
                    {item.title}
                  </Link>
                  <p className="text-lg font-semibold text-gray-500 mt-1">${item.price.toFixed(2)}</p>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 rounded-full px-3 py-1 border border-gray-200 dark:border-gray-700">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-purple-600 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      -
                    </button>
                    <span className="w-4 text-center font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-purple-600 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm font-medium text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-1.5 rounded-full transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          <button 
            onClick={clearCart}
            className="self-start mt-4 text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            Clear entire cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="sticky top-24 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 md:p-8 shadow-sm">
            <h2 className="text-2xl font-bold font-poppins mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800 pb-6 mb-6">
              <div className="flex justify-between">
                <span>Subtotal ({items.length} items)</span>
                <span className="text-gray-900 dark:text-white font-medium">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping estimate</span>
                <span className="text-gray-900 dark:text-white font-medium">Calculated at checkout</span>
              </div>
              <div className="flex justify-between">
                <span>Tax estimate</span>
                <span className="text-gray-900 dark:text-white font-medium">Calculated at checkout</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end mb-8">
              <span className="text-base font-medium">Order Total</span>
              <span className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 font-poppins">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            
            <button 
              onClick={() => router.push('/checkout')}
              className="w-full rounded-2xl bg-gradient-to-r from-purple-600 to-blue-500 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-purple-500/20 hover:scale-[1.02] hover:shadow-purple-500/40 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
