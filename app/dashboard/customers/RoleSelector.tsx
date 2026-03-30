'use client'

import { useState } from 'react';
import { updateUserRole } from './actions';
import { Loader2 } from 'lucide-react';

export default function RoleSelector({ userId, currentRole, isAdmin }: { userId: string, currentRole: string, isAdmin: boolean }) {
  const [role, setRole] = useState(currentRole);
  const [loading, setLoading] = useState(false);

  async function handleChange(newRole: string) {
    if (!isAdmin) return;
    if (!confirm(`Change role to ${newRole}?`)) return;

    setLoading(true);
    const result = await updateUserRole(userId, newRole);
    if (result.success) {
      setRole(newRole);
    } else {
      alert(result.error);
    }
    setLoading(false);
  }

  if (!isAdmin) {
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
        role === 'admin' ? 'bg-purple-100 text-purple-700' : 
        role === 'manager' ? 'bg-blue-100 text-blue-700' : 
        role === 'vendor' ? 'bg-orange-100 text-orange-700' :
        'bg-gray-100 text-gray-700'
      }`}>
        {role}
      </span>
    );
  }

  return (
    <div className="relative inline-block">
      <select 
        value={role}
        disabled={loading}
        onChange={(e) => handleChange(e.target.value)}
        className={`appearance-none px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider outline-none cursor-pointer border-2 transition-all ${
          role === 'admin' ? 'bg-purple-50 border-purple-100 text-purple-700' : 
          role === 'manager' ? 'bg-blue-50 border-blue-100 text-blue-700' : 
          role === 'vendor' ? 'bg-orange-50 border-orange-100 text-orange-700' :
          'bg-gray-50 border-gray-100 text-gray-700'
        } hover:scale-105 active:scale-95 disabled:opacity-50`}
      >
        <option value="customer">Customer</option>
        <option value="vendor">Vendor</option>
        <option value="manager">Manager</option>
        <option value="admin">Admin</option>
      </select>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/50 rounded-xl">
          <Loader2 className="w-3 h-3 animate-spin text-purple-600" />
        </div>
      )}
    </div>
  );
}
