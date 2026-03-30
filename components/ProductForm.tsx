'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createProduct, updateProduct, uploadImage } from '@/app/dashboard/products/actions';
import { Loader2, ArrowLeft, Upload, Image as ImageIcon, AlertCircle, X } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';

const supabase = createClient();

export default function ProductForm({ initialData }: { initialData?: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [images, setImages] = useState<string[]>(initialData?.images || (initialData?.image_url ? [initialData.image_url] : []));
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(initialData?.category || '');

  const isEdit = !!initialData;

  useEffect(() => {
    async function fetchCategories() {
      const { data } = await supabase.from('categories').select('name').order('name');
      if (data) setCategories(data);
    }
    fetchCategories();
  }, []);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);

    try {
      const newImages = [...images];
      for (let i = 0; i < files.length; i++) {
        const formData = new FormData();
        formData.append('file', files[i]);
        const result = await uploadImage(formData);
        if (result.success && result.url) {
          newImages.push(result.url);
        } else {
          setError(result.error || 'Upload failed. Ensure "products" bucket is public.');
        }
      }
      setImages(newImages);
    } catch (err) {
      setError('An unexpected error occurred during upload.');
    } finally {
      setUploading(false);
    }
  }

  function removeImage(index: number) {
    setImages(images.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!selectedCategory) {
      setError('Please select a category');
      setLoading(false);
      return;
    }

    const formData = new FormData(e.currentTarget);
    // Send images as a JSON string for the server action
    formData.set('images', JSON.stringify(images));
    formData.set('category', selectedCategory);

    const result = isEdit 
      ? await updateProduct(initialData.id, formData)
      : await createProduct(formData);

    if (result.success) {
      router.push('/dashboard/products');
      router.refresh();
    } else {
      setError(result.error || `Failed to ${isEdit ? 'update' : 'create'} product`);
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto pb-20 px-4 sm:px-6">
      <div className="mb-8 font-poppins">
        <Link 
          href="/dashboard/products" 
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-purple-600 transition-colors mb-4 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to management
        </Link>
        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
          {isEdit ? 'Update Product' : 'Create New Product'}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">
          {isEdit ? 'Refine the details of your store item.' : 'Add a new masterpiece to your collection.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 shadow-sm space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Product Title *</label>
                <input 
                  required
                  name="title"
                  type="text" 
                  defaultValue={initialData?.title}
                  placeholder="e.g. Premium Wireless Headphones" 
                  className="w-full px-5 py-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-black/20 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Description</label>
                <textarea 
                  name="description"
                  rows={6}
                  defaultValue={initialData?.description}
                  placeholder="Share the story behind this product..." 
                  className="w-full px-5 py-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-black/20 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all resize-none font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Price ($) *</label>
                  <input 
                    required
                    name="price"
                    type="number" 
                    step="0.01"
                    defaultValue={initialData?.price}
                    className="w-full px-5 py-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-black/20 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Stock</label>
                  <input 
                    name="stock"
                    type="number" 
                    defaultValue={initialData?.stock}
                    className="w-full px-5 py-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-black/20 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                   <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest">Product Gallery</h2>
                   <div className="relative">
                      <input 
                        type="file" 
                        multiple
                        accept="image/*" 
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      />
                      <button type="button" className="text-xs font-bold text-purple-600 flex items-center gap-2 hover:bg-purple-50 dark:hover:bg-purple-900/20 px-3 py-2 rounded-xl transition-colors">
                        <Upload className="w-4 h-4" />
                        Add Photos
                      </button>
                   </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                   {images.map((url, idx) => (
                      <div key={idx} className="aspect-square rounded-2xl border border-gray-100 dark:border-gray-800 relative group overflow-hidden bg-gray-50 dark:bg-black/20">
                         <img src={url} alt={`Product ${idx}`} className="w-full h-full object-cover" />
                         <button 
                            type="button" 
                            onClick={() => removeImage(idx)}
                            className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg active:scale-90"
                         >
                            <X className="w-3 h-3" />
                         </button>
                      </div>
                   ))}
                   
                   {uploading && (
                      <div className="aspect-square rounded-2xl border-2 border-dashed border-purple-100 dark:border-purple-900/30 flex items-center justify-center bg-purple-50/20 dark:bg-purple-900/10">
                         <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
                      </div>
                   )}

                   {images.length === 0 && !uploading && (
                      <div className="col-span-full py-12 flex flex-col items-center justify-center border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-2xl">
                         <ImageIcon className="w-10 h-10 text-gray-200 mb-2" />
                         <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">No photos yet</p>
                      </div>
                   )}
                </div>
            </div>
          </div>

          <div className="space-y-6">
             <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 shadow-sm space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Category *</label>
                  <select 
                    required
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-5 py-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-black/20 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all font-medium appearance-none"
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat.name} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                  <p className="text-[10px] text-gray-500">Categories can be managed in the Categories dashboard.</p>
                </div>

                <div className="space-y-4 pt-4">
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Quick Actions</p>
                   {error && (
                      <div className="p-4 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 rounded-2xl text-[10px] font-bold uppercase tracking-wider border border-red-100 dark:border-red-900/30 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        {error}
                      </div>
                    )}
                   
                   <button 
                      disabled={loading || uploading}
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-500 hover:scale-[1.02] disabled:opacity-50 text-white p-5 rounded-3xl font-black transition-all shadow-2xl shadow-purple-500/30 active:scale-95 uppercase tracking-widest text-sm"
                    >
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isEdit ? 'Update Details' : 'Publish Product')}
                    </button>
                </div>
             </div>
          </div>
        </div>
      </form>
    </div>
  );
}


