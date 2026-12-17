// src/app/api/avaliacao/route.ts
// Endpoint POST /api/avaliacao — recebe uma avaliação (com fotos opcionais)
// e grava no Supabase (sempre como não aprovada, para moderação do admin).

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

const MAX_FOTOS = 4;
const MAX_TAMANHO_MB = 5;
const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp'];

interface AvaliacaoPayload {
  nome?: string;
  tipoServico?: string;
  nota?: number;
  comentario?: string;
  fotos?: { nome: string; tipo: string; base64: string }[];
}

function validate(body: AvaliacaoPayload): string | null {
  if (
    !body.nome ||
    typeof body.nome !== 'string' ||
    body.nome.trim().length < 2
  ) {
    return 'Informe seu nome.';
  }
  if (!body.tipoServico || typeof body.tipoServico !== 'string') {
    return 'Selecione o tipo de serviço.';
  }
  if (
    typeof body.nota !== 'number' ||
    body.nota < 1 ||
    body.nota > 5 ||
    !Number.isInteger(body.nota)
  ) {
    return 'Nota inválida (deve ser de 1 a 5).';
  }
  if (
    !body.comentario ||
    typeof body.comentario !== 'string' ||
    body.comentario.trim().length < 10
  ) {
    return 'Escreva um comentário com pelo menos 10 caracteres.';
  }
  return null;
}

export async function POST(request: NextRequest) {
  let body: AvaliacaoPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Requisição inválida.' },
      { status: 400 }
    );
  }

  const validationError = validate(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  try {
    const fotos = body.fotos ?? [];

    // Limite de quantidade
    if (fotos.length > MAX_FOTOS) {
      return NextResponse.json(
        { error: `Envie no máximo ${MAX_FOTOS} fotos.` },
        { status: 400 }
      );
    }

    const fotosUrls: string[] = [];

    for (const foto of fotos) {
      // 1) Tipo MIME permitido
      if (!TIPOS_PERMITIDOS.includes(foto.tipo)) {
        return NextResponse.json(
          { error: 'Formato de imagem não permitido. Use JPG, PNG ou WEBP.' },
          { status: 400 }
        );
      }

      // 2) Extensão permitida (reforço contra mime forjado)
      const extNome = (foto.nome.split('.').pop() || '').toLowerCase();
      if (!['jpg', 'jpeg', 'png', 'webp'].includes(extNome)) {
        return NextResponse.json(
          { error: 'Extensão de imagem não permitida. Use JPG, PNG ou WEBP.' },
          { status: 400 }
        );
      }

      // 3) Tamanho (base64 ~ 4/3 do binário)
      const tamanhoAproxMB = (foto.base64.length * 3) / 4 / (1024 * 1024);
      if (tamanhoAproxMB > MAX_TAMANHO_MB) {
        return NextResponse.json(
          { error: `Cada foto deve ter no máximo ${MAX_TAMANHO_MB} MB.` },
          { status: 400 }
        );
      }

      // 4) Magic bytes — garante que o conteúdo é imagem de verdade
      let bin: Buffer;
      try {
        bin = Buffer.from(foto.base64, 'base64');
      } catch {
        return NextResponse.json(
          { error: 'Arquivo de imagem inválido.' },
          { status: 400 }
        );
      }

      const isJpg = bin[0] === 0xff && bin[1] === 0xd8;
      const isPng =
        bin[0] === 0x89 &&
        bin[1] === 0x50 &&
        bin[2] === 0x4e &&
        bin[3] === 0x47;
      const isWebp = bin.toString('ascii', 8, 12) === 'WEBP';

      if (!isJpg && !isPng && !isWebp) {
        return NextResponse.json(
          { error: 'Arquivo de imagem inválido.' },
          { status: 400 }
        );
      }

      const ext =
        foto.tipo === 'image/png'
          ? 'png'
          : foto.tipo === 'image/webp'
          ? 'webp'
          : 'jpg';

      const fileName = `avaliacao-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}.${ext}`;

      const { error: upErr } = await supabaseAdmin.storage
        .from('avaliacoes')
        .upload(fileName, bin, { contentType: foto.tipo });

      if (upErr) {
        console.error('[api/avaliacao] Erro no upload:', upErr);
        return NextResponse.json(
          { error: 'Falha ao enviar uma das fotos.' },
          { status: 500 }
        );
      }

      const { data: pub } = supabaseAdmin.storage
        .from('avaliacoes')
        .getPublicUrl(fileName);

      if (pub?.publicUrl) fotosUrls.push(pub.publicUrl);
    }

    // Grava como não aprovada (moderação do admin)
    const { error: insertErr } = await supabaseAdmin.from('avaliacoes').insert({
      nome: body.nome!.trim(),
      tipo_servico: body.tipoServico!.trim(),
      nota: body.nota!,
      comentario: body.comentario!.trim(),
      fotos: fotosUrls,
      aprovado: false,
    });

    if (insertErr) {
      console.error('[api/avaliacao] Erro ao gravar:', insertErr);
      return NextResponse.json(
        {
          error:
            'Não foi possível registrar sua avaliação. Tente novamente.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          'Avaliação enviada! Ela será exibida no site após aprovação da equipe.',
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[api/avaliacao] Erro inesperado:', err);
    return NextResponse.json(
      { error: 'Erro inesperado. Tente novamente.' },
      { status: 500 }
    );
  }
}