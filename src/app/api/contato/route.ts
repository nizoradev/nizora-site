// src/app/api/contato/route.ts
// Endpoint POST /api/contato — recebe o formulário e grava no Supabase.

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

interface ContatoPayload {
  nome?: string;
  email?: string;
  empresa?: string;
  tipoProjeto?: string;
  mensagem?: string;
  consentimento?: boolean;
}

function validatePayload(body: ContatoPayload): string | null {
  if (!body.nome || typeof body.nome !== 'string' || body.nome.trim().length < 2) {
    return 'Nome inválido.';
  }
  if (
    !body.email ||
    typeof body.email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
  ) {
    return 'E-mail inválido.';
  }
  if (!body.tipoProjeto || typeof body.tipoProjeto !== 'string') {
    return 'Tipo de projeto inválido.';
  }
  if (
    !body.mensagem ||
    typeof body.mensagem !== 'string' ||
    body.mensagem.trim().length < 10
  ) {
    return 'Mensagem inválida (mínimo 10 caracteres).';
  }
  if (body.consentimento !== true) {
    return 'É necessário concordar com a Política de Privacidade.';
  }
  return null;
}

export async function POST(request: NextRequest) {
  let body: ContatoPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Requisição inválida.' },
      { status: 400 }
    );
  }

  const validationError = validatePayload(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  try {
    const { error } = await supabaseAdmin.from('contatos').insert({
      nome: body.nome!.trim(),
      email: body.email!.trim().toLowerCase(),
      empresa: body.empresa?.trim() || null,
      tipo_projeto: body.tipoProjeto!.trim(),
      mensagem: body.mensagem!.trim(),
      consentimento: true,
      consentimento_em: new Date().toISOString(),
    });

    if (error) {
      console.error('[api/contato] Erro ao gravar no Supabase:', error);
      return NextResponse.json(
        { error: 'Não foi possível registrar sua mensagem. Tente novamente.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error('[api/contato] Erro inesperado:', err);
    return NextResponse.json(
      { error: 'Não foi possível registrar sua mensagem. Tente novamente.' },
      { status: 500 }
    );
  }
}