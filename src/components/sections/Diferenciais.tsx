// src/components/sections/Diferenciais.tsx
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import styles from './Diferenciais.module.css';

/* Os 5 diferenciais oficiais do briefing.
   As descrições abaixo detalham cada diferencial de forma coerente com o
   posicionamento da NIZORA (tecnologia, estratégia, design, personalização,
   propósito) — sem inventar funcionalidades ou promessas que o briefing
   não faça. */
const diferenciais = [
  {
    number: '01',
    title: 'Soluções personalizadas',
    description:
      'Nada de modelos prontos: cada projeto é pensado a partir da identidade, das necessidades e dos objetivos do negócio.',
  },
  {
    number: '02',
    title: 'Tecnologia e inovação',
    description:
      'Uso de tecnologias modernas para construir soluções atuais, eficientes e preparadas para evoluir.',
  },
  {
    number: '03',
    title: 'Design pensado para cada projeto',
    description:
      'Design que traduz a identidade da marca e organiza a experiência — unindo estética, clareza e funcionalidade.',
  },
  {
    number: '04',
    title: 'Atenção aos detalhes',
    description:
      'Cuidado em cada etapa, do conceito à entrega final, para que o resultado seja consistente e refinado.',
  },
  {
    number: '05',
    title: 'Desenvolvimento com propósito',
    description:
      'Tecnologia a serviço de objetivos reais: cada decisão busca gerar valor e fortalecer a presença digital do negócio.',
  },
];

export function Diferenciais() {
  return (
    <section
      id="diferenciais"
      className={styles.diferenciais}
      aria-label="Diferenciais da NIZORA"
    >
      <div className="container">
        {/* Cabeçalho */}
        <div className={styles.header}>
          <RevealOnScroll>
            <span className={styles.eyebrow}>Diferenciais</span>
          </RevealOnScroll>
          <RevealOnScroll delay={80}>
            <h2 className={styles.title}>
              O que torna cada projeto{' '}
              <span className={styles.titleAccent}>único.</span>
            </h2>
          </RevealOnScroll>
        </div>

        {/* Lista editorial */}
        <ul className={styles.list}>
          {diferenciais.map((item, i) => (
            <RevealOnScroll
              key={item.number}
              as="li"
              delay={80 + i * 70}
              className={styles.item}
            >
              <span className={styles.number}>{item.number}</span>
              <div className={styles.body}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemDescription}>{item.description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </ul>
      </div>
    </section>
  );
}