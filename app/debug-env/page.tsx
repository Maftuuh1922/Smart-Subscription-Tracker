'use client';

import { supabase, supabaseStatus } from '@/lib/supabaseClient';

export default function DebugEnvPage() {
  const status = supabaseStatus();
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Debug Environment</h1>
      <pre className="p-4 rounded bg-gray-100 text-sm overflow-auto">
{JSON.stringify({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL ? '(set)' : '(missing)',
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '(set)' : '(missing)',
  CLIENT_CREATED: status.hasClient,
  URL_PRESENT: status.urlPresent,
  ANON_PRESENT: status.anonPresent,
}, null, 2)}
      </pre>
      {!supabase && (
        <div className="p-4 bg-red-100 text-red-700 rounded">
          Supabase client not initialized. Periksa file .env.local dan restart dev server.
        </div>
      )}
      <p className="text-sm text-gray-600">Halaman ini hanya untuk debug lokal. Hapus sebelum produksi.</p>
    </div>
  );
}
