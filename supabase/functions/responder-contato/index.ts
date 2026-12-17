// @ts-nocheck
// supabase/functions/responder-contato/index.ts
// Edge Function que envia a resposta do admin ao cliente via Resend.

import { createClient } from 'jsr:@supabase/supabase-js@2';

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')!;
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

const FROM_EMAIL = 'NIZORA <onboarding@resend.dev>'; // troque quando tiver domínio verificado

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // 1) Autenticação do usuário (admin logado)
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) return json({ error: 'Não autenticado.' }, 401);

    const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
      global: { headers: { Authorization: authHeader } },
    });

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return json({ error: 'Não autenticado.' }, 401);

    // 2) Verificar se é admin
    const { data: admin } = await supabase
      .from('admins')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!admin) return json({ error: 'Sem permissão de administrador.' }, 403);

    // 3) Ler o corpo
    const body = await req.json();
    const { contatoId, resposta } = body as {
      contatoId?: number;
      resposta?: string;
    };

    if (!contatoId || !resposta || resposta.trim().length < 5) {
      return json(
        { error: 'Dados inválidos. Informe o contato e uma resposta.' },
        400
      );
    }

    // 4) Buscar o contato
    const { data: contato, error: fetchError } = await supabase
      .from('contatos')
      .select('*')
      .eq('id', contatoId)
      .single();

    if (fetchError || !contato) {
      return json({ error: 'Contato não encontrado.' }, 404);
    }

    // 5) Montar HTML do e-mail
    const html = `
      <div style="font-family: Inter, Arial, sans-serif; color: #0B0F2D; max-width: 600px; margin: 0 auto;">
        <h2 style="font-family: Montserrat, Arial, sans-serif;">Olá, ${contato.nome}!</h2>
        <p>Recebemos sua mensagem e aqui está nossa resposta:</p>
        <blockquote style="border-left: 3px solid #7A3AED; padding-left: 12px; color: #555;">
          ${contato.mensagem}
        </blockquote>
        <p style="margin-top: 24px;"><strong>Resposta da NIZORA:</strong></p>
        <p>${resposta.replace(/\n/g, '<br/>')}</p>
        <p style="margin-top: 32px; color: #555;">
          Atenciosamente,<br/>
          <strong>Equipe NIZORA</strong><br/>
          Presença digital com propósito.
        </p>
      </div>
    `;

    // 6) Enviar via Resend
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [contato.email],
        subject: `Resposta da NIZORA — ${contato.tipo_projeto}`,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error('Erro do Resend:', errText);
      return json({ error: 'Falha ao enviar o e-mail.' }, 502);
    }

    // 7) Marcar como respondido e salvar resposta
    const { error: updateError } = await supabase
      .from('contatos')
      .update({ respondido: true, resposta_admin: resposta.trim() })
      .eq('id', contatoId);

    if (updateError) {
      console.error('Erro ao atualizar contato:', updateError);
      return json(
        { error: 'E-mail enviado, mas falhou ao salvar o status.' },
        500
      );
    }

    return json({ ok: true });
  } catch (err) {
    console.error('Erro inesperado:', err);
    return json({ error: 'Erro inesperado.' }, 500);
  }
});