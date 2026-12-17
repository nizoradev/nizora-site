// src/components/sections/SimuladorOrcamento.tsx
'use client';

import { useState } from 'react';
import styles from './SimuladorOrcamento.module.css';

/* Tabela de estimativas (valores fictícios/ajustáveis).
   Os multiplicadores de escopo aplicam sobre o valor base do tipo. */
const tipos = [
  { id: 'site', label: 'Site institucional', base: 1000 },
  { id: 'landing', label: 'Landing page', base: 600 },
  { id: 'sistema', label: 'Sistema personalizado', base: 1800 },
  { id: 'solucao', label: 'Solução digital', base: 1300 },
] as const;

const escopos = [
  { id: 'basico', label: 'Básico', multiplicador: 1 },
  { id: 'medio', label: 'Intermediário', multiplicador: 1.3 },
  { id: 'avancado', label: 'Avançado', multiplicador: 1.6 },
] as const;

type TipoId = (typeof tipos)[number]['id'];
type EscopoId = (typeof escopos)[number]['id'];

export function SimuladorOrcamento() {
  const [tipo, setTipo] = useState<TipoId>('site');
  const [escopo, setEscopo] = useState<EscopoId>('medio');

  const tipoSelecionado = tipos.find((t) => t.id === tipo)!;
  const escopoSelecionado = escopos.find((e) => e.id === escopo)!;

  const estimativa = Math.round(
    tipoSelecionado.base * escopoSelecionado.multiplicador
  );

  return (
    <div className={styles.simulador}>
      <div className={styles.header}>
        <h3 className={styles.title}>Simule seu investimento</h3>
        <p className={styles.subtitle}>
          Selecione o tipo de projeto e o escopo para ter uma estimativa
          inicial.
        </p>
      </div>

      {/* Tipo de projeto */}
      <div className={styles.field}>
        <span className={styles.label}>Tipo de projeto</span>
        <div className={styles.options} role="group" aria-label="Tipo de projeto">
          {tipos.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`${styles.option} ${tipo === t.id ? styles.active : ''}`}
              onClick={() => setTipo(t.id)}
              aria-pressed={tipo === t.id}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Escopo */}
      <div className={styles.field}>
        <span className={styles.label}>Escopo</span>
        <div className={styles.options} role="group" aria-label="Escopo">
          {escopos.map((e) => (
            <button
              key={e.id}
              type="button"
              className={`${styles.option} ${escopo === e.id ? styles.active : ''}`}
              onClick={() => setEscopo(e.id)}
              aria-pressed={escopo === e.id}
            >
              {e.label}
            </button>
          ))}
        </div>
      </div>

      {/* Resultado */}
      <div className={styles.result} aria-live="polite">
        <span className={styles.resultLabel}>Estimativa inicial</span>
        <span className={styles.resultValue}>
          R$ {estimativa.toLocaleString('pt-BR')}
        </span>
        <span className={styles.resultNote}>
          Valor aproximado. O orçamento final depende do escopo detalhado.
        </span>
      </div>
    </div>
  );
}