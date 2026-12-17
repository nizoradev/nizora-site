// src/components/sections/Projetos.tsx
'use client';

import { useEffect, useState } from 'react';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { ProjectGallery } from '@/components/ui/ProjectGallery';
import { supabaseClient } from '@/lib/supabaseClient';
import styles from './Projetos.module.css';

interface Projeto {
  id: number;
  numero: string;
  nome: string;
  descricao: string;
  imagens: string[];
  ordem: number;
  ativo: boolean;
}

export function Projetos() {
  const [projects, setProjects] = useState<Projeto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabaseClient
        .from('projetos')
        .select('*')
        .eq('ativo', true)
        .order('ordem', { ascending: true });

      if (error) {
        console.error('Erro ao carregar projetos:', error);
        setLoading(false);
        return;
      }

      setProjects((data ?? []) as Projeto[]);
      setLoading(false);
    }

    load();
  }, []);

  return (
    <section
      id="projetos"
      className={styles.projetos}
      aria-label="Projetos da NIZORA"
    >
      <div className="container">
        {/* Cabeçalho */}
        <div className={styles.header}>
          <RevealOnScroll>
            <span className={styles.eyebrow}>Projetos</span>
          </RevealOnScroll>
          <RevealOnScroll delay={80}>
            <h2 className={styles.title}>
              Ideias que{' '}
              <span className={styles.titleAccent}>ganham forma.</span>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={140}>
            <p className={styles.subtitle}>
              Conheça alguns projetos desenvolvidos pela NIZORA.
            </p>
          </RevealOnScroll>
        </div>

        {/* Grade de projetos */}
        <div className={styles.grid}>
          {loading ? (
            <p
              style={{
                color: 'var(--text-on-dark-muted)',
                gridColumn: '1 / -1',
                textAlign: 'center',
                padding: '2rem',
              }}
            >
              Carregando projetos...
            </p>
          ) : projects.length === 0 ? (
            <p
              style={{
                color: 'var(--text-on-dark-muted)',
                gridColumn: '1 / -1',
                textAlign: 'center',
                padding: '2rem',
              }}
            >
              Nenhum projeto cadastrado ainda.
            </p>
          ) : (
            projects.map((project, i) => (
              <RevealOnScroll
                key={project.id}
                as="article"
                delay={80 + i * 90}
                className={styles.card}
              >
                <div className={styles.visualArea}>
                  {project.imagens && project.imagens.length > 0 ? (
                    <ProjectGallery
  images={project.imagens.map((src, idx) => ({
    src,
    alt: `Captura de tela ${idx + 1} do projeto ${project.nome}`,
  }))}
/>
                  ) : (
                    <div className={styles.placeholder} aria-hidden="true">
                      <span className={styles.placeholderText}>
                        Imagem em breve
                      </span>
                    </div>
                  )}
                </div>

                <div className={styles.meta}>
                  <span className={styles.number}>{project.numero}</span>
                  <h3 className={styles.name}>{project.nome}</h3>
                </div>
                <p className={styles.description}>{project.descricao}</p>
              </RevealOnScroll>
            ))
          )}
        </div>
      </div>
    </section>
  );
}