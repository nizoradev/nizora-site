// src/components/sections/Sobre.tsx
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import styles from './Sobre.module.css';

/* Princípios exibidos no painel lateral.
   São derivações diretas dos diferenciais do briefing (personalização,
   detalhe, propósito) — não inventam nada novo. */
const principles = [
  {
    index: '01',
    text: 'Cada projeto é pensado a partir da identidade e das necessidades reais do negócio.',
  },
  {
    index: '02',
    text: 'Atenção aos detalhes em cada etapa, do conceito à entrega final.',
  },
  {
    index: '03',
    text: 'Tecnologia com propósito: soluções modernas, personalizadas e confiáveis.',
  },
];

export function Sobre() {
  return (
    <section id="sobre" className={styles.sobre} aria-label="Sobre a NIZORA">
      <div className={`container ${styles.inner}`}>
        {/* Coluna esquerda: título + parágrafos institucionais */}
        <div className={styles.content}>
          <RevealOnScroll>
            <span className={styles.eyebrow}>Sobre a NIZORA</span>
          </RevealOnScroll>

          <RevealOnScroll delay={80}>
            <h2 className={styles.title}>
              Tecnologia com intenção.{' '}
              <span className={styles.titleAccent}>Soluções com propósito.</span>
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={160}>
            <div className={styles.paragraphs}>
              <p>
                A NIZORA é uma empresa de desenvolvimento web e soluções digitais
                que une tecnologia, estratégia e design para transformar ideias
                em experiências online.
              </p>
              <p>
                Acreditamos que uma presença digital bem construída vai além da
                aparência. Ela precisa representar a identidade de um negócio,
                atender às suas necessidades e oferecer uma experiência
                funcional para quem a utiliza.
              </p>
              <p>
                Por isso, cada projeto é pensado com atenção aos detalhes,
                buscando desenvolver soluções modernas, personalizadas e
                confiáveis.
              </p>
            </div>
          </RevealOnScroll>
        </div>

        {/* Coluna direita: painel editorial */}
        <aside className={styles.aside}>
          <RevealOnScroll delay={120}>
            <span className={styles.number}>01</span>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <p className={styles.manifesto}>
              Mais do que sites: experiências digitais construídas com
              identidade, estratégia e propósito.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={280}>
            <ul className={styles.principles}>
              {principles.map((p) => (
                <li key={p.index} className={styles.principle}>
                  <span className={styles.principleIndex}>{p.index}</span>
                  <span className={styles.principleText}>{p.text}</span>
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </aside>
      </div>
    </section>
  );
}