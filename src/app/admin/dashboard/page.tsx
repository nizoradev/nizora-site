// src/app/admin/dashboard/page.tsx
'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabaseClient } from '@/lib/supabaseClient';
import styles from './dashboard.module.css';

interface Contato {
  id: number;
  nome: string;
  email: string;
  empresa: string | null;
  tipo_projeto: string;
  mensagem: string;
  created_at: string;
  respondido: boolean | null;
  resposta_admin: string | null;
}

type Filter = 'todas' | 'pendentes' | 'respondidas';

function formatDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMin / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMin < 1) return 'agora mesmo';
  if (diffMin < 60) return `há ${diffMin} min`;
  if (diffHours < 24) return `há ${diffHours} h`;
  if (diffDays < 7) return `há ${diffDays} dias`;

  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function IconAll() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

function IconPending() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function IconDone() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function IconEmpty() {
  return (
    <svg className={styles.emptyIcon} viewBox="0 0 48 48" aria-hidden="true">
      <rect x="8" y="10" width="32" height="28" rx="3" />
      <path d="M8 18h32M14 26h14M14 32h20" />
      <circle cx="13" cy="14" r="0.8" fill="currentColor" />
      <circle cx="17" cy="14" r="0.8" fill="currentColor" />
      <circle cx="21" cy="14" r="0.8" fill="currentColor" />
    </svg>
  );
}

export default function AdminDashboard() {
  const router = useRouter();

  const [contatos, setContatos] = useState<Contato[]>([]);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('todas');
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Resposta por contato
  const [respostas, setRespostas] = useState<Record<number, string>>({});
  const [sendingId, setSendingId] = useState<number | null>(null);
  const [sentFeedbackId, setSentFeedbackId] = useState<number | null>(null);

  const checkAuthAndLoad = useCallback(async () => {
    try {
      const { data: { user } } = await supabaseClient.auth.getUser();

      if (!user) {
        router.replace('/admin');
        return;
      }

      const { data: adminRow, error: adminError } = await supabaseClient
        .from('admins')
        .select('user_id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (adminError) {
        console.error('Erro ao verificar admin:', adminError);
        setError('Não foi possível verificar suas permissões.');
        setLoading(false);
        return;
      }

      if (!adminRow) {
        setError('Sua conta não tem permissão de administrador.');
        setLoading(false);
        return;
      }

      setUserEmail(user.email ?? null);

      const { data, error: listError } = await supabaseClient
        .from('contatos')
        .select('*')
        .order('created_at', { ascending: false });

      if (listError) {
        console.error('Erro ao carregar contatos:', listError);
        setError('Não foi possível carregar as mensagens.');
        setLoading(false);
        return;
      }

      setContatos((data ?? []) as Contato[]);
      setLoading(false);
    } catch (err) {
      console.error('Erro inesperado no dashboard:', err);
      setError('Ocorreu um erro ao carregar o painel.');
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    checkAuthAndLoad();
  }, [checkAuthAndLoad]);

  async function toggleRespondido(contato: Contato) {
    const novoValor = !(contato.respondido ?? false);
    setUpdatingId(contato.id);

    setContatos((prev) =>
      prev.map((c) =>
        c.id === contato.id ? { ...c, respondido: novoValor } : c
      )
    );

    const { error } = await supabaseClient
      .from('contatos')
      .update({ respondido: novoValor })
      .eq('id', contato.id);

    setUpdatingId(null);

    if (error) {
      console.error('Erro ao atualizar status:', error);
      setContatos((prev) =>
        prev.map((c) =>
          c.id === contato.id ? { ...c, respondido: !novoValor } : c
        )
      );
      setError('Não foi possível atualizar o status. Tente novamente.');
      setTimeout(() => setError(null), 4000);
    }
  }

  async function enviarResposta(contato: Contato) {
    const texto = (respostas[contato.id] ?? '').trim();
    if (texto.length < 5) {
      setError('Escreva uma resposta com pelo menos 5 caracteres.');
      setTimeout(() => setError(null), 4000);
      return;
    }

    setSendingId(contato.id);

    try {
      const { data, error } = await supabaseClient.functions.invoke(
        'responder-contato',
        { body: { contatoId: contato.id, resposta: texto } }
      );

      if (error || (data as { error?: string })?.error) {
        const msg =
          (data as { error?: string })?.error ||
          error?.message ||
          'Falha ao enviar a resposta.';
        setError(msg);
        setTimeout(() => setError(null), 5000);
        setSendingId(null);
        return;
      }

      setContatos((prev) =>
        prev.map((c) =>
          c.id === contato.id
            ? { ...c, respondido: true, resposta_admin: texto }
            : c
        )
      );
      setRespostas((prev) => ({ ...prev, [contato.id]: '' }));
      setSentFeedbackId(contato.id);
      setTimeout(() => setSentFeedbackId(null), 4000);
      setSendingId(null);
    } catch (err) {
      console.error('Erro inesperado ao enviar resposta:', err);
      setError('Erro inesperado ao enviar a resposta. Tente novamente.');
      setTimeout(() => setError(null), 5000);
      setSendingId(null);
    }
  }

  async function copiarEmail(email: string) {
    try {
      await navigator.clipboard.writeText(email);
    } catch (err) {
      console.error('Não foi possível copiar o e-mail:', err);
    }
  }

  async function handleLogout() {
    await supabaseClient.auth.signOut();
    router.replace('/admin');
  }

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return contatos.filter((c) => {
      if (filter === 'pendentes' && c.respondido) return false;
      if (filter === 'respondidas' && !c.respondido) return false;

      if (term) {
        const haystack = [
          c.nome,
          c.email,
          c.empresa ?? '',
          c.mensagem,
          c.tipo_projeto,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(term)) return false;
      }

      return true;
    });
  }, [contatos, filter, search]);

  const total = contatos.length;
  const pendentes = contatos.filter((c) => !c.respondido).length;
  const respondidas = total - pendentes;

  if (loading) {
    return (
      <main className={styles.page}>
        <div className="container">
          <div className={styles.loading}>
            <span className={styles.spinner} />
            Carregando mensagens...
          </div>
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
              Mensagens <span className={styles.titleAccent}>recebidas</span>
            </h1>
          </div>
            <Link href="/admin/avaliacoes" className={styles.logoutButton}>
    Avaliações
  </Link>
          <div className={styles.userBar}>
            <Link href="/admin/projetos" className={styles.logoutButton}>
              Gerenciar projetos
            </Link>
            {userEmail && <span className={styles.userEmail}>{userEmail}</span>}
            <button
              type="button"
              className={styles.logoutButton}
              onClick={handleLogout}
            >
              Sair
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              padding: '1rem',
              marginBottom: '1.5rem',
              background: 'rgba(229, 72, 77, 0.08)',
              border: '1px solid rgba(229, 72, 77, 0.3)',
              borderRadius: 8,
              color: '#8C1D18',
              fontSize: '0.9rem',
            }}
          >
            {error}
          </div>
        )}

        <div className={styles.stats}>
          <button
            type="button"
            className={`${styles.stat} ${filter === 'todas' ? styles.statActive : ''}`}
            onClick={() => setFilter('todas')}
          >
            <div className={styles.statText}>
              <span className={styles.statValue}>{total}</span>
              <span className={styles.statLabel}>Todas</span>
            </div>
            <span className={styles.statIcon}>
              <IconAll />
            </span>
          </button>

          <button
            type="button"
            className={`${styles.stat} ${filter === 'pendentes' ? styles.statActive : ''}`}
            onClick={() => setFilter('pendentes')}
          >
            <div className={styles.statText}>
              <span className={styles.statValue}>{pendentes}</span>
              <span className={styles.statLabel}>Pendentes</span>
            </div>
            <span className={styles.statIcon}>
              <IconPending />
            </span>
          </button>

          <button
            type="button"
            className={`${styles.stat} ${filter === 'respondidas' ? styles.statActive : ''}`}
            onClick={() => setFilter('respondidas')}
          >
            <div className={styles.statText}>
              <span className={styles.statValue}>{respondidas}</span>
              <span className={styles.statLabel}>Respondidas</span>
            </div>
            <span className={styles.statIcon}>
              <IconDone />
            </span>
          </button>
        </div>

        <div className={styles.searchWrap}>
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Buscar por nome, e-mail, empresa ou mensagem..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.list}>
          {filtered.length === 0 ? (
            <div className={styles.empty}>
              <IconEmpty />
              <span className={styles.emptyTitle}>
                {contatos.length === 0
                  ? 'Nenhuma mensagem ainda'
                  : 'Nada por aqui'}
              </span>
              <span className={styles.emptyText}>
                {contatos.length === 0
                  ? 'Quando alguém preencher o formulário de contato, a mensagem aparecerá aqui.'
                  : 'Nenhuma mensagem corresponde ao filtro ou busca atual.'}
              </span>
            </div>
          ) : (
            filtered.map((c) => {
              const isDone = !!c.respondido;
              const isUpdating = updatingId === c.id;
              const isSending = sendingId === c.id;
              const justSent = sentFeedbackId === c.id;

              return (
                <article
                  key={c.id}
                  className={`${styles.card} ${isDone ? styles.cardDone : ''}`}
                >
                  <div className={styles.cardHead}>
                    <div className={styles.sender}>
                      <span className={styles.senderName}>{c.nome}</span>
                      <span className={styles.senderMeta}>
                        <a href={`mailto:${c.email}`}>{c.email}</a>
                        {c.empresa && ` · ${c.empresa}`}
                      </span>
                    </div>

                    <div className={styles.badgeGroup}>
                      <span
                        className={`${styles.badge} ${
                          isDone ? styles.badgeDone : styles.badgePending
                        }`}
                      >
                        <span className={styles.badgeDot} />
                        {isDone ? 'Respondida' : 'Pendente'}
                      </span>

                      <label className={styles.checkLabel}>
                        <input
                          type="checkbox"
                          checked={isDone}
                          disabled={isUpdating}
                          onChange={() => toggleRespondido(c)}
                        />
                        <span className={styles.checkBox} />
                        {isUpdating ? 'Salvando...' : 'Marcar respondida'}
                      </label>
                    </div>
                  </div>

                  <div className={styles.messageBox}>{c.mensagem}</div>

                  <div className={styles.cardFooter}>
                    <div className={styles.messageMeta}>
                      <span className={styles.tag}>{c.tipo_projeto}</span>
                      <span className={styles.dateMeta}>
                        Recebida {formatDate(c.created_at)}
                      </span>
                    </div>

                    <div className={styles.cardActions}>
                      <button
                        type="button"
                        className={styles.actionButton}
                        onClick={() => copiarEmail(c.email)}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <rect x="9" y="9" width="12" height="12" rx="2" />
                          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                        </svg>
                        Copiar e-mail
                      </button>
                      <a
                        href={`mailto:${c.email}?subject=${encodeURIComponent(
                          `Re: ${c.tipo_projeto} — NIZORA`
                        )}`}
                        className={styles.actionButton}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 6h16v12H4z" />
                          <path d="M4 7l8 6 8-6" />
                        </svg>
                        Responder pelo e-mail
                      </a>
                    </div>
                  </div>

                  {/* Bloco de resposta por e-mail */}
                  <div className={styles.responseBlock}>
                    {c.resposta_admin ? (
                      <div className={styles.sentBox}>
                        <span className={styles.sentLabel}>
                          Resposta enviada
                        </span>
                        {c.resposta_admin}
                      </div>
                    ) : (
                      <>
                        <span className={styles.responseLabel}>
                          Responder ao cliente por e-mail
                        </span>
                        <textarea
                          className={styles.responseTextarea}
                          placeholder="Escreva a resposta que será enviada ao e-mail do cliente..."
                          value={respostas[c.id] ?? ''}
                          onChange={(e) =>
                            setRespostas((prev) => ({
                              ...prev,
                              [c.id]: e.target.value,
                            }))
                          }
                          disabled={isSending}
                        />
                        <div className={styles.responseActions}>
                          {justSent && (
                            <span
                              style={{
                                fontSize: '0.8rem',
                                color: '#1F6E3D',
                                alignSelf: 'center',
                              }}
                            >
                              ✓ Resposta enviada com sucesso.
                            </span>
                          )}
                          <button
                            type="button"
                            className={styles.sendButton}
                            onClick={() => enviarResposta(c)}
                            disabled={isSending}
                          >
                            {isSending
                              ? 'Enviando...'
                              : 'Enviar resposta por e-mail'}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </main>
  );
}