'use client'

import { useState } from 'react';
import { Trash2, Loader2 } from 'lucide-react';
import { deleteProduct } from '@/app/dashboard/products/actions';

export default function DeleteProductButton({ id, title }: { id: string, title: string }) {
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    setLoading(true);
    const result = await deleteProduct(id);
    
    if (!result.success) {
      alert(result.error || 'Failed to delete product');
      setLoading(false);
    }
  }

  return (
    <button 
      onClick={handleDelete}
      disabled={loading}
      className="p-2 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
      aria-label="Delete product"
    >
      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
    </button>
  );
}
