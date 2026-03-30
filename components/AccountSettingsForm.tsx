'use client'

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { updateProfile } from '@/app/auth/actions';
import { Loader2, User, Mail, CheckCircle2 } from 'lucide-react';

const supabase = createClient();

export default function AccountSettingsForm({ user, profile }: { user: any, profile: any }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [currentProfile, setCurrentProfile] = useState(profile || {});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const result = await updateProfile(formData);

    if (result.success) {
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      // Refresh local state manually to show updated data without full reload
      setCurrentProfile({ ...currentProfile, name: formData.get('full_name') as string });
    } else {
      setMessage({ type: 'error', text: result.error || 'Failed to update profile' });
    }
    setLoading(false);
  }

  return (
    <div className="lg:col-span-2 space-y-6">
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 shadow-sm space-y-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <User className="w-5 h-5 text-purple-600" />
          Personal Information
        </h2>

        {message && (
          <div className={`p-4 rounded-2xl text-sm border flex items-center gap-2 ${
            message.type === 'success' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-500 border-red-100'
          }`}>
            {message.type === 'success' && <CheckCircle2 className="w-4 h-4" />}
            {message.text}
          </div>
        )}

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Full Name</label>
            <input 
              defaultValue={currentProfile.name || user?.user_metadata?.full_name || ''}
              name="full_name"
              type="text" 
              className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-800 bg-transparent focus:ring-2 focus:ring-purple-500/50 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 opacity-50">Email Address (Read-only)</label>
            <div className="w-full px-4 py-3 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20 text-gray-500 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              {user?.email}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
          <button 
            disabled={loading}
            type="submit"
            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-8 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-purple-500/20 active:scale-95"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
