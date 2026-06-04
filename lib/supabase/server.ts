import { createServerClient } from '@supabase/ssr';
// @ts-ignore
import { cookies } from 'next/headers';

/**
 * Creates a server-side Supabase client for Next.js Server Components.
 * This client is configured to use the secure cookies API for session management.
 */
export async function createClient() {
  const cookieStore = await cookies();

  // Guard against missing environment variables gracefully in local/preview development
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '';

  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase URL or Anon Key is missing. Falling back to local state mock.');
  }

  return createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The setAll method can be ignored if called from Server Components
            // during automatic token refresh if response headers are already sent.
          }
        },
      },
    }
  );
}
