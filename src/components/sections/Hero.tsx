// src/components/sections/Hero.tsx
import { Button } from '@/components/ui/Button';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-label="Início">
      <div className={`container ${styles.inner}`}>
        {/* Coluna de texto */}
        <div className={styles.content}>
          <span className={styles.eyebrow}>NIZORA · Desenvolvimento Web</span>

          <h1 className={styles.title}>
            Seu negócio merece uma presença digital{' '}
            <span className={styles.titleAccent}>extraordinária.</span>
          </h1>

          <p className={styles.subtitle}>
            Unimos tecnologia, estratégia e design para transformar ideias em
            experiências online — soluções modernas, personalizadas e
            confiáveis para o seu negócio.
          </p>

          <div className={styles.actions}>
            <Button href="#contato" variant="primary">
              Solicite um orçamento
            </Button>
            <Button href="#projetos" variant="secondary">
              Conheça nossos projetos
            </Button>
          </div>
        </div>

        {/* Coluna gráfica: símbolo N + órbitas */}
        <div className={styles.visual} aria-hidden="true">
          <span className={`${styles.orbit} ${styles.orbitOuter}`} />
          <span className={`${styles.orbit} ${styles.orbitInner}`} />

          <div className={styles.nSymbol}>
            <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient
                  id="heroNGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#3B5BFF" />
                  <stop offset="100%" stopColor="#7A3AED" />
                </linearGradient>
              </defs>
              {/* N estilizado: haste esquerda + diagonal + haste direita */}
              <path
                d="M 30 200 L 30 20 L 170 200 L 170 20"
                fill="none"
                stroke="url(#heroNGradient)"
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Faixa inferior: pilares */}
      <div className={`container ${styles.pillars}`}>
        <span className={styles.pillar}>Estratégia</span>
        <span className={styles.pillar}>Design</span>
        <span className={styles.pillar}>Tecnologia</span>
      </div>
    </section>
  );
}