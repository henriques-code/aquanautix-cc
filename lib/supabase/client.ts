import { createBrowserClient } from "@supabase/ssr";

// Cliente Supabase para Client Components.
// Só usa a chave publishable — nunca a service role (prompt master §32).
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
