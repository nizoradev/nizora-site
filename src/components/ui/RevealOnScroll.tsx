// src/components/ui/RevealOnScroll.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './RevealOnScroll.module.css';

interface RevealOnScrollProps {
  children: React.ReactNode;
  /** Atraso em ms (para escalonar vários itens) */
  delay?: number;
  className?: string;
  /** Tag HTML a renderizar (default: div) */
  as?: 'div' | 'section' | 'article' | 'li';
}

export function RevealOnScroll({
  children,
  delay = 0,
  className,
  as: Tag = 'div',
}: RevealOnScrollProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* Se o navegador não suportar, mostra logo */
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const classes = [
    styles.reveal,
    visible ? styles.visible : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag
      // @ts-expect-error — ref tipada dinamicamente por Tag
      ref={ref}
      className={classes}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}