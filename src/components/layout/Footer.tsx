// src/components/layout/Footer.tsx
import { Logo } from '@/components/ui/Logo';
import { navItems, siteConfig } from '@/content/site';
import styles from './Footer.module.css';

/* Links institucionais/legais */
const legalLinks = [
  { label: 'Política de Privacidade', href: '/politica-de-privacidade' },
  { label: 'Termos de Uso', href: '/termos-de-uso' },
  { label: 'Política de Cookies', href: '/politica-de-cookies' },
  { label: 'Política de Reembolso', href: '/politica-de-reembolso' },
];

/* O ano é fixado no momento do build (não usa Date dinâmico em render).
   Em 1º de janeiro, um novo deploy atualiza automaticamente.
   Isso evita o erro de prerender do Next.js 16 com new Date() e a
   necessidade da flag experimental cacheComponents. */
const BUILD_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo variant="footer" />
            <p className={styles.brandSlogan}>
              {siteConfig.name} — {siteConfig.slogan}
            </p>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Navegação</h3>
            <ul className={styles.linkList}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Institucional</h3>
            <ul className={styles.linkList}>
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {BUILD_YEAR} <strong>{siteConfig.name}</strong>. Todos os direitos
            reservados.
          </span>
          <span>
            {siteConfig.name} — {siteConfig.slogan}
          </span>
        </div>
      </div>
    </footer>
  );
}