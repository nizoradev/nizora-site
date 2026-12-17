// src/components/sections/Avaliacoes.tsx
'use client';

import { useEffect, useState, FormEvent } from 'react';
import Image from 'next/image';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { supabaseClient } from '@/lib/supabaseClient';
import styles from './Avaliacoes.module.css';

interface Avaliacao {
  id: number;
  nome: string;
  tipo_servico: string;
  nota: number;
  comentario: string;
  fotos: string[];
  created_at: string;
}

const tiposServico = [
  'Site institucional',
  'Landing page',
  'Sistema personalizado',
  'Solução digital',
];

const MAX_FOTOS = 4;
const MAX_MB = 5;
const TIPOS_MIME = ['image/jpeg', 'image/png', 'image/webp'];
const EXTENSOES = ['jpg', 'jpeg', 'png', 'webp'];

/* Converte File para base64 (sem prefixo data:) */
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const idx = result.indexOf(',');
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function Stars({ nota }: { nota: number }) {
  return (
    <span className={styles.stars} aria-label={`${nota} de 5 estrelas`}>
      {'★'.repeat(nota)}
      {'☆'.repeat(5 - nota)}
    </span>
  );
}

export function Avaliacoes() {
  const [lista, setLista] = useState<Avaliacao[]>([]);
  const [loading, setLoading] = useState(true);

  // Form
  const [nome, setNome] = useState('');
  const [tipoServico, setTipoServico] = useState('');
  const [nota, setNota] = useState(0);
  const [comentario, setComentario] = useState('');
  const [fotos, setFotos] = useState<File[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [feedback, setFeedback] = useState<{
    tipo: 'success' | 'error';
    msg: string;
  } | null>(null);
  const [erros, setErros] = useState<Record<string, string>>({});

  useEffect(() => {
    async function load() {
      const { data, error } = await supabaseClient
        .from('avaliacoes')
        .select('*')
        .eq('aprovado', true)
        .order('created_at', { ascending: false });

      if (!error && data) setLista(data as Avaliacao[]);
      setLoading(false);
    }
    load();
  }, []);

  const media =
    lista.length > 0
      ? lista.reduce((acc, a) => acc + a.nota, 0) / lista.length
      : 0;

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (nome.trim().length < 2) e.nome = 'Informe seu nome.';
    if (!tipoServico) e.tipoServico = 'Selecione o tipo de serviço.';
    if (nota < 1 || nota > 5) e.nota = 'Escolha uma nota de 1 a 5 estrelas.';
    if (comentario.trim().length < 10)
      e.comentario = 'Escreva um comentário (mínimo 10 caracteres).';
    if (fotos.length > MAX_FOTOS)
      e.fotos = `Envie no máximo ${MAX_FOTOS} fotos.`;
    setErros(e);
    return Object.keys(e).length === 0;
  }

  function handleFotosChange(files: FileList | null) {
    if (!files || files.length === 0) {
      setFotos([]);
      setErros((prev) => {
        const next = { ...prev };
        delete next.fotos;
        return next;
      });
      return;
    }

    const validos: File[] = [];
    const errosArquivos: string[] = [];

    for (const file of Array.from(files)) {
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      const tipoOk =
        TIPOS_MIME.includes(file.type) && EXTENSOES.includes(ext);

      if (!tipoOk) {
        errosArquivos.push(
          `"${file.name}" não é uma imagem válida. Use JPG, PNG ou WEBP.`
        );
        continue;
      }

      if (file.size > MAX_MB * 1024 * 1024) {
        errosArquivos.push(
          `"${file.name}" excede o limite de ${MAX_MB} MB.`
        );
        continue;
      }

      validos.push(file);
    }

    const limitados = validos.slice(0, MAX_FOTOS);
    if (validos.length > MAX_FOTOS) {
      errosArquivos.push(
        `Foram selecionadas ${validos.length} imagens, mas o limite é ${MAX_FOTOS}. As primeiras ${MAX_FOTOS} foram mantidas.`
      );
    }

    setFotos(limitados);

    setErros((prev) => {
      const next = { ...prev };
      if (errosArquivos.length > 0) {
        next.fotos = errosArquivos.join(' ');
      } else {
        delete next.fotos;
      }
      return next;
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (enviando) return;
    if (!validate()) return;

    setEnviando(true);
    setFeedback(null);

    try {
      const fotosPayload = await Promise.all(
        fotos.map(async (f) => ({
          nome: f.name,
          tipo: f.type,
          base64: await fileToBase64(f),
        }))
      );

      const res = await fetch('/api/avaliacao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome,
          tipoServico,
          nota,
          comentario,
          fotos: fotosPayload,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || 'Não foi possível enviar a avaliação.');
      }

      setFeedback({
        tipo: 'success',
        msg:
          data.message ||
          'Avaliação enviada! Ela aparecerá no site após aprovação.',
      });
      setNome('');
      setTipoServico('');
      setNota(0);
      setComentario('');
      setFotos([]);
      setErros({});
    } catch (err) {
      setFeedback({
        tipo: 'error',
        msg:
          err instanceof Error
            ? err.message
            : 'Não foi possível enviar. Tente novamente.',
      });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section
      id="avaliacoes"
      className={styles.avaliacoes}
      aria-label="Avaliações de clientes"
    >
      <div className="container">
        <div className={styles.header}>
          <RevealOnScroll>
            <span className={styles.eyebrow}>Avaliações</span>
          </RevealOnScroll>
          <RevealOnScroll delay={80}>
            <h2 className={styles.title}>
              O que dizem{' '}
              <span className={styles.titleAccent}>nossos clientes.</span>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={140}>
            <p className={styles.subtitle}>
              Avaliações reais enviadas por clientes da NIZORA — todas passam
              por moderação antes de serem exibidas.
            </p>
          </RevealOnScroll>
        </div>

        {loading ? (
          <p className={styles.empty}>Carregando avaliações...</p>
        ) : lista.length === 0 ? (
          <p className={styles.empty}>
            Ainda não há avaliações aprovadas. Se você já trabalhou com a
            NIZORA, envie a sua abaixo!
          </p>
        ) : (
          <>
            <div className={styles.summary}>
              <span className={styles.summaryValue}>
                {media.toFixed(1)}
              </span>
              <div className={styles.summaryText}>
                <Stars nota={Math.round(media)} />
                <div>
                  <strong>Média geral</strong> baseada em {lista.length}{' '}
                  {lista.length === 1
                    ? 'avaliação aprovada'
                    : 'avaliações aprovadas'}
                  .
                </div>
              </div>
            </div>

            <div className={styles.grid}>
              {lista.map((a) => (
                <article key={a.id} className={styles.card}>
                  <div className={styles.cardHead}>
                    <span className={styles.cardName}>{a.nome}</span>
                    <span className={styles.cardTag}>{a.tipo_servico}</span>
                  </div>
                  <Stars nota={a.nota} />
                  <p className={styles.comment}>{a.comentario}</p>
                  {a.fotos && a.fotos.length > 0 && (
                    <div className={styles.photos}>
                      {a.fotos.map((url) => (
                        <Image
                          key={url}
                          src={url}
                          alt={`Foto enviada por ${a.nome}`}
                          width={64}
                          height={64}
                          className={styles.photo}
                          unoptimized
                        />
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </>
        )}

        {/* Formulário para enviar nova avaliação */}
        <RevealOnScroll delay={120}>
          <div className={styles.formWrap}>
            <h3 className={styles.formTitle}>Deixe sua avaliação</h3>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="av-nome">
                    Seu nome *
                  </label>
                  <input
                    id="av-nome"
                    className={styles.input}
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Como quer ser identificado"
                    disabled={enviando}
                  />
                  {erros.nome && (
                    <span className={styles.errorText}>{erros.nome}</span>
                  )}
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="av-tipo">
                    Tipo de serviço *
                  </label>
                  <select
                    id="av-tipo"
                    className={styles.select}
                    value={tipoServico}
                    onChange={(e) => setTipoServico(e.target.value)}
                    disabled={enviando}
                  >
                    <option value="" disabled>
                      Selecione
                    </option>
                    {tiposServico.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {erros.tipoServico && (
                    <span className={styles.errorText}>
                      {erros.tipoServico}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.field}>
                <span className={styles.label}>Sua nota *</span>
                <div
                  className={styles.starPicker}
                  role="radiogroup"
                  aria-label="Nota de 1 a 5 estrelas"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`${styles.starButton} ${
                        n <= nota ? styles.starActive : ''
                      }`}
                      onClick={() => setNota(n)}
                      aria-label={`${n} ${n === 1 ? 'estrela' : 'estrelas'}`}
                      aria-pressed={nota === n}
                      disabled={enviando}
                    >
                      ★
                    </button>
                  ))}
                </div>
                {erros.nota && (
                  <span className={styles.errorText}>{erros.nota}</span>
                )}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="av-comentario">
                  Comentário *
                </label>
                <textarea
                  id="av-comentario"
                  className={styles.textarea}
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  placeholder="Conte como foi sua experiência com a NIZORA..."
                  disabled={enviando}
                />
                {erros.comentario && (
                  <span className={styles.errorText}>{erros.comentario}</span>
                )}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="av-fotos">
                  Fotos (opcional — até {MAX_FOTOS} imagens, {MAX_MB} MB cada)
                </label>
                <input
                  id="av-fotos"
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(e) => handleFotosChange(e.target.files)}
                  disabled={enviando}
                />
                {erros.fotos && (
                  <span className={styles.errorText}>{erros.fotos}</span>
                )}
              </div>

              {feedback && (
                <div
                  className={`${styles.feedback} ${
                    feedback.tipo === 'success'
                      ? styles.feedbackSuccess
                      : styles.feedbackError
                  }`}
                  role={feedback.tipo === 'error' ? 'alert' : 'status'}
                >
                  {feedback.msg}
                </div>
              )}

              <button
                type="submit"
                className={styles.submit}
                disabled={enviando}
              >
                {enviando ? 'Enviando...' : 'Enviar avaliação'}
              </button>
            </form>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}