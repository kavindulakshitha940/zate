'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updateOrderStatus } from '@/app/dashboard/orders/actions';
import { Loader2 } from 'lucide-react';

export default function OrderStatusDropdown({ orderId, currentStatus }: { orderId: string, currentStatus: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(currentStatus);

  const statuses = [
    { value: 'pending', label: 'Pending' },
    { value: 'paid', label: 'Processing' }, // Managed as Processing
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  async function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value;
    setLoading(true);
    setStatus(newStatus);

    const result = await updateOrderStatus(orderId, newStatus);
    if (result.success) {
      router.refresh();
    } else {
      alert(result.error || 'Failed to update status');
      setStatus(currentStatus); // Revert
    }
    setLoading(false);
  }

  const getStatusColor = (s: string) => {
    switch(s) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500';
      case 'paid': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500';
      case 'shipped': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'delivered': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-500';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="relative flex items-center gap-2">
      <select 
        value={status}
        disabled={loading}
        onChange={handleStatusChange}
        className={`appearance-none font-bold uppercase tracking-widest text-[10px] px-4 py-2 rounded-full border border-transparent outline-none transition-all pr-8 ${getStatusColor(status)} disabled:opacity-50`}
      >
        {statuses.map((s) => (
          <option key={s.value} value={s.value} className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white uppercase font-bold tracking-widest text-[10px]">
            {s.label}
          </option>
        ))}
      </select>
      <div className="absolute right-3 pointer-events-none top-1/2 -translate-y-1/2">
        <svg className="w-3 h-3 current-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </div>
      {loading && <Loader2 className="w-4 h-4 animate-spin text-purple-600" />}
    </div>
  );
}
