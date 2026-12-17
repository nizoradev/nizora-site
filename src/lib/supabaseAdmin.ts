// src/lib/supabaseAdmin.ts
// Cliente Supabase para uso EXCLUSIVO no servidor (API routes).
// Usa a service_role key — NUNCA importe este arquivo em Client Components.

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl) {
  throw new Error(
    'Variável de ambiente NEXT_PUBLIC_SUPABASE_URL não configurada. Verifique o .env.local.'
  );
}

if (!serviceRoleKey) {
  throw new Error(
    'Variável de ambiente SUPABASE_SERVICE_ROLE_KEY não configurada. Verifique o .env.local.'
  );
}

export const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});