// src/lib/supabaseClient.ts
// Cliente Supabase para uso no NAVEGADOR (Client Components).
// Usa a chave pública (anon/publishable) e respeita RLS.
// NUNCA use a service_role key aqui.

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl) {
  throw new Error(
    'Variável NEXT_PUBLIC_SUPABASE_URL não configurada. Verifique o .env.local.'
  );
}

if (!supabaseAnonKey) {
  throw new Error(
    'Variável NEXT_PUBLIC_SUPABASE_ANON_KEY não configurada. Verifique o .env.local.'
  );
}

export const supabaseClient = createClient(supabaseUrl, supabaseAnonKey);