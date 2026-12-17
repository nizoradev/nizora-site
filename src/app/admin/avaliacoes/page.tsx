// src/app/admin/avaliacoes/page.tsx
'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { supabaseClient } from '@/lib/supabaseClient';
import styles from './avaliacoes.module.css';

interface Avaliacao {
  id: number;
  nome: string;
  tipo_servico: string;
  nota: number;
  comentario: string;
  fotos: string[];
  aprovado: boolean;
  created_at: string;
}

export default function AdminAvaliacoes() {
  const router = useRouter();
  const [lista, setLista] = useState<Avaliacao[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data: { user } } = await supabaseClient.auth.getUser();
    if (!user) {
      router.replace('/admin');
      return;
    }

    const { data: admin } = await supabaseClient
      .from('admins')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!admin) {
      setError('Sem permissão de administrador.');
      setLoading(false);
      return;
    }

    const { data, error: listErr } = await supabaseClient
      .from('avaliacoes')
      .select('*')
      .order('created_at', { ascending: false });

    if (listErr) {
      console.error(listErr);
      setError('Não foi possível carregar as avaliações.');
      setLoading(false);
      return;
    }

    setLista((data ?? []) as Avaliacao[]);
    setLoading(false);
  }, [router]);

  useEffect(() => {
    load();
  }, [load]);

  async function setAprovado(a: Avaliacao, aprovado: boolean) {
    const { error: updErr } = await supabaseClient
      .from('avaliacoes')
      .update({ aprovado })
      .eq('id', a.id);

    if (updErr) {
      setError('Não foi possível atualizar.');
      return;
    }

    setLista((prev) =>
      prev.map((x) => (x.id === a.id ? { ...x, aprovado } : x))
    );
  }

  async function excluir(a: Avaliacao) {
    if (!window.confirm(`Excluir a avaliação de "${a.nome}"?`)) return;

    // Remove as fotos do storage
    for (const url of a.fotos ?? []) {
      const marker = '/storage/v1/object/public/avaliacoes/';
      const idx = url.indexOf(marker);
      if (idx !== -1) {
        const path = decodeURIComponent(url.slice(idx + marker.length));
        await supabaseClient.storage.from('avaliacoes').remove([path]);
      }
    }

    const { error: delErr } = await supabaseClient
      .from('avaliacoes')
      .delete()
      .eq('id', a.id);

    if (delErr) {
      setError('Não foi possível excluir.');
      return;
    }

    setLista((prev) => prev.filter((x) => x.id !== a.id));
  }

  if (loading) {
    return (
      <main className={styles.page}>
        <div className="container">
          <p style={{ padding: '2rem', color: 'var(--text-on-light-muted)' }}>
            Carregando avaliações...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className="container">
        <div className={styles.topbar}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>Painel Administrativo</span>
            <h1 className={styles.title}>
              Moderação de{' '}
              <span className={styles.titleAccent}>avaliações</span>
            </h1>
          </div>

          <Link href="/admin/dashboard" className={styles.ghostButton}>
            ← Voltar ao painel
          </Link>
        </div>

        {error && (
          <p style={{ color: '#8C1D18', marginBottom: '1rem' }}>{error}</p>
        )}

        <div className={styles.list}>
          {lista.length === 0 ? (
            <div className={styles.empty}>
              Nenhuma avaliação recebida ainda.
            </div>
          ) : (
            lista.map((a) => (
              <article key={a.id} className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.name}>{a.nome}</span>
                  <span className={styles.tag}>{a.tipo_servico}</span>
                  <span className={styles.tag}>
                    {a.aprovado ? '✅ Aprovada' : '⏳ Pendente'}
                  </span>
                </div>

                <span className={styles.stars}>
                  {'★'.repeat(a.nota)}
                  {'☆'.repeat(5 - a.nota)}
                </span>

                <p className={styles.comment}>{a.comentario}</p>

                {a.fotos && a.fotos.length > 0 && (
                  <div className={styles.photos}>
                    {a.fotos.map((url) => (
                      <Image
                        key={url}
                        src={url}
                        alt={`Foto de ${a.nome}`}
                        width={72}
                        height={72}
                        className={styles.photo}
                        unoptimized
                      />
                    ))}
                  </div>
                )}

                <div className={styles.actions}>
                  {!a.aprovado ? (
                    <button
                      className={styles.btnApprove}
                      onClick={() => setAprovado(a, true)}
                    >
                      Aprovar e exibir no site
                    </button>
                  ) : (
                    <button
                      className={styles.btnReject}
                      onClick={() => setAprovado(a, false)}
                    >
                      Desaprovar (ocultar)
                    </button>
                  )}
                  <button
                    className={styles.btnReject}
                    onClick={() => excluir(a)}
                  >
                    Excluir
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}