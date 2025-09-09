import { createClient } from '@supabase/supabase-js';
// Using relative path to avoid path alias resolution issues in some tooling contexts
import type { Database } from '../types/database';

// --- Client (browser) supabase instance ---
// We intentionally do NOT provide any fallback 'placeholder' value so that
// misconfiguration is obvious and easier to debug. Returning null only when
// the required env vars are truly missing / empty.

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const rawAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

function isMissing(v?: string) {
  return !v || v.length < 10; // minimal length sanity check
}

if (typeof window !== 'undefined') {
  // Run-time diagnostic once in browser (will be stripped from prod builds minified)
  if (isMissing(rawUrl) || isMissing(rawAnon)) {
    // Avoid logging the keys themselves (security)
    // eslint-disable-next-line no-console
    console.error('[Supabase] Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY');
  }
}

export const supabase = !isMissing(rawUrl) && !isMissing(rawAnon)
  ? createClient<Database>(rawUrl as string, rawAnon as string)
  : null;

// --- Server helper (NEVER expose service role key to client bundle) ---
export const createServerSupabaseClient = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (isMissing(url) || isMissing(serviceKey)) {
    return null;
  }

  return createClient<Database>(url as string, serviceKey as string, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};

// Utility to expose minimal status (used by debug page)
export const supabaseStatus = () => ({
  hasClient: !!supabase,
  urlPresent: !isMissing(rawUrl),
  anonPresent: !isMissing(rawAnon),
});
