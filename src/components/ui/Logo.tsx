// src/components/ui/Logo.tsx
import Image from 'next/image';
import Link from 'next/link';
import styles from './Logo.module.css';

interface LogoProps {
  variant?: 'header' | 'footer';
  /** Se true, envolve num Link para a home. Default: true */
  linkToHome?: boolean;
  className?: string;
}

export function Logo({
  variant = 'header',
  linkToHome = true,
  className,
}: LogoProps) {
  const classes = [
    styles.logo,
    variant === 'header' ? styles.headerLogo : styles.footerLogo,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  /* A altura visual é controlada pelo CSS (.headerLogo .logoImage / .footerLogo .logoImage).
     Aqui passamos width/height apenas como proporção base para o next/image.
     A proporção 3:1 funciona para a maioria das logos horizontais (símbolo + nome). */
  const baseHeight = variant === 'header' ? 54 : 68;
  const baseWidth = Math.round(baseHeight * 3);

  const content = (
    <Image
      src="/images/logo-nizora.png"
      alt="NIZORA — Desenvolvimento Web"
      width={baseWidth}
      height={baseHeight}
      priority
      className={styles.logoImage}
    />
  );

  if (!linkToHome) {
    return <span className={classes}>{content}</span>;
  }

return (
  <Link href="/#inicio" className={classes} aria-label="NIZORA — Início">
    {content}
  </Link>
);
}