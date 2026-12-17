// src/components/layout/LegalPage.tsx
import Link from 'next/link';
import styles from './LegalPage.module.css';

interface LegalPageProps {
  eyebrow: string;
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}

export function LegalPage({
  eyebrow,
  title,
  updatedAt,
  children,
}: LegalPageProps) {
  return (
    <main className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.updated}>Última atualização: {updatedAt}</p>
        </header>

        <div className={styles.content}>{children}</div>

        <Link href="/" className={styles.backLink}>
          ← Voltar para o início
        </Link>
      </div>
    </main>
  );
}