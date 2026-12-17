// src/app/admin/page.tsx
'use client';

import { useEffect, useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabaseClient } from '@/lib/supabaseClient';
import styles from './login.module.css';

const MAX_TENTATIVAS = 5;
const BLOQUEIO_SEGUNDOS = 60;
const STORAGE_KEY = 'nizora_login_attempts';

interface AttemptsState {
  count: number;
  blockedUntil: number | null;
}

function readAttempts(): AttemptsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { count: 0, blockedUntil: null };
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.count === 'number' &&
      (typeof parsed?.blockedUntil === 'number' || parsed?.blockedUntil === null)
    ) {
      return parsed;
    }
  } catch {
    /* ignora */
  }
  return { count: 0, blockedUntil: null };
}

function writeAttempts(state: AttemptsState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignora */
  }
}

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [bloqueadoAte, setBloqueadoAte] = useState<number | null>(null);
  const [restanteSeg, setRestanteSeg] = useState(0);

  /* Ao montar: ler tentativas e, se ainda estiver bloqueado, iniciar contagem */
  useEffect(() => {
    const state = readAttempts();
    if (state.blockedUntil && state.blockedUntil > Date.now()) {
      setBloqueadoAte(state.blockedUntil);
    }
  }, []);

  /* Atualiza contagem regressiva a cada segundo */
  useEffect(() => {
    if (!bloqueadoAte) return;
    const tick = () => {
      const restante = Math.max(
        0,
        Math.ceil((bloqueadoAte - Date.now()) / 1000)
      );
      setRestanteSeg(restante);
      if (restante === 0) {
        setBloqueadoAte(null);
        writeAttempts({ count: 0, blockedUntil: null });
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [bloqueadoAte]);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;
    if (bloqueadoAte && bloqueadoAte > Date.now()) return;

    setErro('');

    if (!email.trim() || !senha) {
      setErro('Preencha e-mail e senha para continuar.');
      return;
    }

    setEnviando(true);

    try {
      const { error } = await supabaseClient.auth.signInWithPassword({
        email: email.trim(),
        password: senha,
      });

      if (error) {
        const state = readAttempts();
        const novoCount = (state.count || 0) + 1;

        if (novoCount >= MAX_TENTATIVAS) {
          const blockedUntil = Date.now() + BLOQUEIO_SEGUNDOS * 1000;
          writeAttempts({ count: novoCount, blockedUntil });
          setBloqueadoAte(blockedUntil);
          setErro(
            `Muitas tentativas. Tente novamente em ${BLOQUEIO_SEGUNDOS} segundos.`
          );
        } else {
          writeAttempts({ count: novoCount, blockedUntil: null });
          const restantes = MAX_TENTATIVAS - novoCount;
          setErro(
            `Credenciais inválidas. ${
              restantes === 1
                ? 'Resta 1 tentativa.'
                : `Restam ${restantes} tentativas.`
            }`
          );
        }

        setEnviando(false);
        return;
      }

      /* Sucesso: zera tentativas */
      writeAttempts({ count: 0, blockedUntil: null });
      router.replace('/admin/dashboard');
    } catch (err) {
      console.error('Erro no login:', err);
      setErro('Não foi possível fazer login. Tente novamente.');
      setEnviando(false);
    }
  }

  const bloqueado = !!bloqueadoAte && bloqueadoAte > Date.now();

  return (
    <main className={styles.page}>
      <span className={styles.blobLeft} aria-hidden="true" />

      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Acesso restrito</span>
          <h1 className={styles.title}>
            Painel <span className={styles.titleAccent}>NIZORA</span>
          </h1>
          <p className={styles.subtitle}>
            Entre com suas credenciais de administrador para gerenciar as
            mensagens recebidas.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleLogin} noValidate>
          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>
              E-mail
            </label>
            <div className={styles.inputWrap}>
              <svg
                className={styles.inputIcon}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className={`${styles.input} ${erro ? styles.inputError : ''}`}
                placeholder="voce@nizora.com.br"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (erro) setErro('');
                }}
                disabled={enviando || bloqueado}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="senha" className={styles.label}>
              Senha
            </label>
            <div className={styles.inputWrap}>
              <svg
                className={styles.inputIcon}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <input
                id="senha"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                className={`${styles.input} ${styles.inputPassword} ${
                  erro ? styles.inputError : ''
                }`}
                placeholder="Sua senha"
                value={senha}
                onChange={(e) => {
                  setSenha(e.target.value);
                  if (erro) setErro('');
                }}
                disabled={enviando || bloqueado}
              />
              <button
                type="button"
                className={styles.togglePassword}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                tabIndex={-1}
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.1A10 10 0 0 1 12 5c5 0 9 4 10 7a13 13 0 0 1-3.2 4.2" />
                    <path d="M6.3 6.3A13 13 0 0 0 2 12c1 3 5 7 10 7a10 10 0 0 0 4.1-.9" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12c1-3 5-7 10-7s9 4 10 7c-1 3-5 7-10 7S3 15 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {erro && (
            <div className={styles.errorBox} role="alert">
              <span className={styles.errorDot} />
              <span>{erro}</span>
            </div>
          )}

          {bloqueado && restanteSeg > 0 && (
            <div className={styles.errorBox} role="status">
              <span className={styles.errorDot} />
              <span>
                Login temporariamente bloqueado. Tente novamente em{' '}
                {restanteSeg}s.
              </span>
            </div>
          )}

          <button
            type="submit"
            className={styles.submit}
            disabled={enviando || bloqueado}
          >
            {enviando
              ? 'Entrando...'
              : bloqueado
              ? `Aguarde ${restanteSeg}s`
              : 'Entrar no painel'}
          </button>
        </form>

        <div className={styles.footerNote}>
          <span>NIZORA — Presença digital com propósito.</span>
          <Link href="/" className={styles.backLink}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Voltar ao site
          </Link>
        </div>
      </div>
    </main>
  );
}