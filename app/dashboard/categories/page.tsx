'use client'

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { createCategory, deleteCategory } from './actions';
import { Loader2, Plus, Trash2, Tag, AlertCircle } from 'lucide-react';

const supabase = createClient();

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    setLoading(true);
    const { data, error } = await supabase.from('categories').select('*').order('name');
    if (data) setCategories(data);
    setLoading(false);
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newCategory.trim()) return;
    
    setActionLoading(true);
    setError(null);
    const result = await createCategory(newCategory);
    if (result.success) {
      setNewCategory('');
      fetchCategories();
    } else {
      setError(result.error || 'Failed to create category');
    }
    setActionLoading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this category?')) return;
    
    setActionLoading(true);
    setError(null);
    const result = await deleteCategory(id);
    if (result.success) {
      fetchCategories();
    } else {
      setError(result.error || 'Failed to delete category');
    }
    setActionLoading(false);
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="mb-8 font-poppins">
        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
          Category Management
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">
          Organize your store by creating and managing product categories.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create Category */}
        <div className="lg:col-span-1">
          <form onSubmit={handleCreate} className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 shadow-sm space-y-6 sticky top-8">
            <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Category
            </h2>
            <div className="space-y-4">
              <input 
                type="text" 
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="e.g. Handmade Crafts" 
                className="w-full px-5 py-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-black/20 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all font-medium"
              />
              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-900/10 text-red-500 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {error}
                </div>
              )}
              <button 
                disabled={actionLoading || !newCategory.trim()}
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white p-4 rounded-2xl font-bold transition-all shadow-lg shadow-purple-500/20 active:scale-95"
              >
                {actionLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Category'}
              </button>
            </div>
          </form>
        </div>

        {/* Categories List */}
        <div className="lg:col-span-2">
          {loading ? (
             <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
             </div>
          ) : (
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {categories.length > 0 ? categories.map((cat) => (
                  <div key={cat.id} className="p-6 flex items-center justify-between group hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600">
                        <Tag className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white">{cat.name}</p>
                        <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">{cat.slug}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDelete(cat.id)}
                      className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                )) : (
                  <div className="p-20 text-center text-gray-500">
                    No categories found. Create your first one as a manager!
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
