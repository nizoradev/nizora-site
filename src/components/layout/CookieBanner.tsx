// src/components/layout/CookieBanner.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './CookieBanner.module.css';

const STORAGE_KEY = 'nizora_cookie_consent';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        /* Só mostra depois de um pequeno atraso, para não competir com o carregamento */
        const t = setTimeout(() => setVisible(true), 800);
        return () => clearTimeout(t);
      }
    } catch {
      /* Se o localStorage estiver bloqueado, não mostra o banner */
    }
  }, []);

  function choose(value: 'accepted' | 'rejected') {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ value, at: new Date().toISOString() })
      );
    } catch {
      /* ignora falha de armazenamento */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className={styles.banner}
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
    >
      <p className={styles.text}>
        <strong>Usamos cookies</strong> para melhorar sua experiência. Os
        cookies estritamente necessários já estão ativos; os de análise só serão
        usados com o seu consentimento. Saiba mais na{' '}
        <Link href="/politica-de-cookies">Política de Cookies</Link>.
      </p>

      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.button} ${styles.reject}`}
          onClick={() => choose('rejected')}
        >
          Recusar análise
        </button>
        <button
          type="button"
          className={`${styles.button} ${styles.accept}`}
          onClick={() => choose('accepted')}
        >
          Aceitar cookies
        </button>
      </div>
    </div>
  );
}