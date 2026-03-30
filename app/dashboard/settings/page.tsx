import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import { Shield } from 'lucide-react';
import AccountSettingsForm from '@/components/AccountSettingsForm';

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold font-poppins text-gray-900 dark:text-white">
          Account Settings
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Manage your personal information and account security.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <AccountSettingsForm user={user} profile={profile} />

        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-600" />
              Security
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800">
                <p className="text-sm font-bold text-gray-700 dark:text-gray-300">Role</p>
                <p className="text-sm text-purple-600 font-medium capitalize mt-1">
                  {profile?.role || 'Customer'}
                </p>
              </div>
              <p className="text-xs text-gray-500">
                To change your password or delete your account, please contact store support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
