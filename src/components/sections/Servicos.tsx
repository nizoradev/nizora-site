// src/components/sections/Servicos.tsx
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import {
  IconSite,
  IconLanding,
  IconSystem,
  IconSolution,
} from './ServiceIcons';
import styles from './Servicos.module.css';

/* Os 4 serviços oficiais do briefing, com descrições oficiais. */
const services = [
  {
    number: '01',
    title: 'Sites institucionais',
    description:
      'Desenvolvimento de sites profissionais para apresentar empresas, fortalecer marcas e construir uma presença digital.',
    Icon: IconSite,
  },
  {
    number: '02',
    title: 'Landing pages',
    description:
      'Páginas estratégicas desenvolvidas para apresentar produtos, serviços e campanhas.',
    Icon: IconLanding,
  },
  {
    number: '03',
    title: 'Sistemas personalizados',
    description:
      'Desenvolvimento de sistemas web adaptados às necessidades e aos processos de cada negócio.',
    Icon: IconSystem,
  },
  {
    number: '04',
    title: 'Soluções digitais',
    description:
      'Criação de aplicações e ferramentas digitais para transformar ideias em projetos funcionais.',
    Icon: IconSolution,
  },
];

export function Servicos() {
  return (
    <section
      id="servicos"
      className={styles.servicos}
      aria-label="Serviços"
    >
      <div className="container">
        {/* Cabeçalho da seção */}
        <div className={styles.header}>
          <RevealOnScroll>
            <span className={styles.eyebrow}>Serviços</span>
          </RevealOnScroll>
          <RevealOnScroll delay={80}>
            <h2 className={styles.title}>
              Soluções digitais para{' '}
              <span className={styles.titleAccent}>
                diferentes necessidades.
              </span>
            </h2>
          </RevealOnScroll>
        </div>

        {/* Grade assimétrica */}
        <div className={styles.grid}>
          {services.map((service, i) => {
            const Icon = service.Icon;
            return (
              <RevealOnScroll
                key={service.number}
                as="article"
                delay={100 + i * 80}
                className={styles.item}
              >
                <div className={styles.itemHead}>
                  <span className={styles.number}>{service.number}</span>
                  <span className={styles.icon}>
                    <Icon />
                  </span>
                </div>
                <h3 className={styles.itemTitle}>{service.title}</h3>
                <p className={styles.itemDescription}>
                  {service.description}
                </p>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}