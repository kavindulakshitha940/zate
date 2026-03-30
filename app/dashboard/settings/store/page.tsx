import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import StoreSettingsForm from '@/components/StoreSettingsForm';

export default async function StoreSettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth');
  }

  // Verify role
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (!['admin', 'manager'].includes(profile?.role || '')) {
    redirect('/dashboard');
  }

  // Fetch settings from table
  const { data: settings } = await supabase.from('store_settings').select('*').single();

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold font-poppins text-gray-900 dark:text-white">
          Store Settings
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">
          Configure payment methods, delivery charges, and global shop rules.
        </p>
      </div>

      <StoreSettingsForm initialSettings={settings} />

      <div className="mt-12 p-6 rounded-3xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30">
          <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-1">Notice:</p>
          <p className="text-xs text-amber-600 dark:text-amber-500 leading-relaxed">
             If saving fails, ensure the <b>store_settings</b> table is created in your Supabase database with columns: <b>id (text, pk)</b>, <b>delivery_charge (numeric)</b>, <b>allow_cod (bool)</b>, and <b>allow_online (bool)</b>.
          </p>
      </div>
    </div>
  );
}
