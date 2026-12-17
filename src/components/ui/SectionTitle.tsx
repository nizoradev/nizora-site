// src/components/ui/SectionTitle.tsx
import styles from './SectionTitle.module.css';

interface SectionTitleProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
  theme?: 'dark' | 'light';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  center = false,
  theme = 'dark',
  as: Tag = 'h2',
  className,
}: SectionTitleProps) {
  const classes = [
    styles.wrapper,
    center ? styles.center : '',
    theme === 'light' ? styles.light : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <Tag className={styles.title}>{title}</Tag>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}