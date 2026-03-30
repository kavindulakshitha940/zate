'use client'

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Loader2, Truck, CreditCard, Save } from 'lucide-react';

const supabase = createClient();

export default function StoreSettingsForm({ initialSettings }: { initialSettings: any }) {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState(initialSettings || {
    delivery_charge: 0,
    allow_cod: true,
    allow_online: true
  });
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase
      .from('store_settings')
      .upsert({ id: 'core_config', ...settings });

    if (error) {
      setMessage({ type: 'error', text: error.message || 'Failed to save settings. Check if table exists!' });
    } else {
      setMessage({ type: 'success', text: 'Store settings updated successfully!' });
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 shadow-sm space-y-8">
        {message && (
          <div className={`p-4 rounded-2xl text-sm border flex items-center gap-2 ${
            message.type === 'success' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-500 border-red-100'
          }`}>
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Shipping Settings */}
          <div className="space-y-6">
            <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <Truck className="w-5 h-5 text-purple-600" />
              Shipping & Delivery
            </h2>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Standard Delivery Charge ($)</label>
              <input 
                type="number" 
                step="0.01"
                value={settings.delivery_charge}
                onChange={(e) => setSettings({ ...settings, delivery_charge: parseFloat(e.target.value) || 0 })}
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-800 bg-transparent focus:ring-2 focus:ring-purple-500/50 outline-none transition-all"
              />
              <p className="text-[10px] text-gray-500">This charge will be applied to all new orders.</p>
            </div>
          </div>

          {/* Payment Settings */}
          <div className="space-y-6">
            <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-purple-600" />
              Payment Methods
            </h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors cursor-pointer group">
                <span className="font-bold text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">Cash on Delivery (COD)</span>
                <input 
                  type="checkbox" 
                  checked={settings.allow_cod}
                  onChange={(e) => setSettings({ ...settings, allow_cod: e.target.checked })}
                  className="w-5 h-5 accent-purple-600"
                />
              </label>
              <label className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors cursor-pointer group">
                <span className="font-bold text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">Online Payment</span>
                <input 
                  type="checkbox" 
                  checked={settings.allow_online}
                  onChange={(e) => setSettings({ ...settings, allow_online: e.target.checked })}
                  className="w-5 h-5 accent-purple-600"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button 
          disabled={loading}
          type="submit"
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-500 hover:scale-105 disabled:opacity-50 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-purple-500/20 active:scale-95"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Save Configuration</>}
        </button>
      </div>
    </form>
  );
}
