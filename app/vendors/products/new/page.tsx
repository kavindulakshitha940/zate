'use client'

import React, { useState } from 'react'
import { createProduct } from '@/app/vendors/actions'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

const categories = [
  'Electronics',
  'Home & Kitchen',
  'Fashion',
  'Health & Beauty',
  'Books',
  'Sports & Outdoors',
  'Toys',
  'Automotive'
]

export default function NewProductPage() {
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const router = useRouter()

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')
    const formData = new FormData(e.currentTarget)
    
    try {
      const res = await createProduct(formData)
      if (res?.error) {
        setErrorMsg(res.error)
      } else {
        router.push('/products')
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl p-8 transition-all hover:shadow-2xl">
        <h1 className="text-3xl font-extrabold font-poppins text-gray-900 dark:text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 inline-block">
          List a New Product
        </h1>
        
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-xl text-sm animate-in fade-in zoom-in slide-in-from-top-4 duration-300">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Product Title</label>
            <input 
              required 
              type="text" 
              name="title" 
              placeholder="e.g. Wireless Noise-Cancelling Headphones"
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-inter"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Description</label>
            <textarea 
              required 
              name="description" 
              rows={4}
              placeholder="Tell customers what makes your product so great..."
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-inter resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Price ($)</label>
              <input 
                required 
                type="number" 
                step="0.01"
                min="0"
                name="price"
                placeholder="0.00"
                className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-inter"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Stock Quantity</label>
              <input 
                required 
                type="number" 
                min="0"
                name="stock"
                placeholder="e.g. 50"
                className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-inter"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Category</label>
            <select 
              name="category" 
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-inter appearance-none cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Product Image</label>
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-2xl hover:border-purple-500/50 transition-colors group relative cursor-pointer">
              <input 
                required 
                type="file" 
                name="image" 
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {!imagePreview ? (
                <div className="text-center group-hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Click or drag to upload</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PNG, JPG or WEBP (Max 2MB)</p>
                </div>
              ) : (
                <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800 animate-in zoom-in-95 duration-500">
                  <Image fill src={imagePreview} alt="Preview" className="object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-sm font-bold">Change Image</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-6">
            <button 
              disabled={loading}
              type="submit" 
              className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-purple-500/20 hover:scale-105 hover:shadow-purple-500/40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                'Publish Product'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
