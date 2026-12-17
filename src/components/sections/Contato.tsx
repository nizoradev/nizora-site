// src/components/sections/Contato.tsx
'use client';

import { useState, FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { SimuladorOrcamento } from './SimuladorOrcamento';
import styles from './Contato.module.css';

const projectTypes = [
  'Site institucional',
  'Landing page',
  'Sistema personalizado',
  'Solução digital',
  'Outro',
];

interface FormState {
  nome: string;
  email: string;
  empresa: string;
  tipoProjeto: string;
  mensagem: string;
  consentimento: boolean;
}

const initialForm: FormState = {
  nome: '',
  email: '',
  empresa: '',
  tipoProjeto: '',
  mensagem: '',
  consentimento: false,
};

type Errors = Partial<Record<keyof FormState, string>>;

export function Contato() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
    }
  }

  function validate(): boolean {
    const newErrors: Errors = {};

    if (!form.nome.trim()) {
      newErrors.nome = 'Informe seu nome.';
    } else if (form.nome.trim().length < 2) {
      newErrors.nome = 'Nome muito curto.';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Informe seu e-mail.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'E-mail inválido.';
    }

    if (!form.tipoProjeto) {
      newErrors.tipoProjeto = 'Selecione um tipo de projeto.';
    }

    if (!form.mensagem.trim()) {
      newErrors.mensagem = 'Escreva uma mensagem.';
    } else if (form.mensagem.trim().length < 10) {
      newErrors.mensagem = 'Mensagem muito curta (mínimo 10 caracteres).';
    }

    if (!form.consentimento) {
      newErrors.consentimento =
        'Para enviar, é necessário concordar com a Política de Privacidade.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    if (!validate()) return;

    setStatus('sending');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || 'Não foi possível enviar a mensagem.');
      }

      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Não foi possível enviar a mensagem. Tente novamente.'
      );
    }
  }

  return (
    <section id="contato" className={styles.contato} aria-label="Contato">
      <div className={`container ${styles.inner}`}>
        {/* Coluna esquerda */}
        <div className={styles.intro}>
          <RevealOnScroll>
            <span className={styles.eyebrow}>Contato</span>
          </RevealOnScroll>

          <RevealOnScroll delay={80}>
            <h2 className={styles.title}>
              Vamos transformar sua ideia em{' '}
              <span className={styles.titleAccent}>realidade?</span>
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={140}>
            <p className={styles.lead}>
              Tem um projeto em mente? Quer desenvolver um site, sistema ou
              solução digital? Entre em contato com a NIZORA e vamos conversar
              sobre suas ideias.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <SimuladorOrcamento />
          </RevealOnScroll>

          <RevealOnScroll delay={260}>
            <div className={styles.contactInfo}>
              <span className={styles.contactLabel}>Onde nos encontrar</span>
              <p className={styles.contactPlaceholder}>
                Informações de contato e redes sociais em breve. Enquanto isso,
                use o formulário ao lado para falar com a NIZORA.
              </p>
            </div>
          </RevealOnScroll>
        </div>

        {/* Coluna direita: formulário */}
        <RevealOnScroll delay={120}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label htmlFor="nome" className={styles.label}>
                  Nome<span className={styles.required}>*</span>
                </label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  className={`${styles.input} ${errors.nome ? styles.inputError : ''}`}
                  placeholder="Seu nome completo"
                  value={form.nome}
                  onChange={(e) => updateField('nome', e.target.value)}
                  aria-invalid={!!errors.nome}
                  aria-describedby={errors.nome ? 'erro-nome' : undefined}
                  disabled={status === 'sending'}
                />
                {errors.nome && (
                  <span id="erro-nome" className={styles.errorText}>
                    {errors.nome}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="email" className={styles.label}>
                  E-mail<span className={styles.required}>*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  placeholder="voce@empresa.com"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'erro-email' : undefined}
                  disabled={status === 'sending'}
                />
                {errors.email && (
                  <span id="erro-email" className={styles.errorText}>
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.field}>
  <label htmlFor="empresa" className={styles.label}>
    Empresa
    <span className={styles.optional}> (opcional)</span>
  </label>
              <input
                id="empresa"
                name="empresa"
                type="text"
                className={styles.input}
                placeholder="Nome da sua empresa (opcional)"
                value={form.empresa}
                onChange={(e) => updateField('empresa', e.target.value)}
                disabled={status === 'sending'}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="tipoProjeto" className={styles.label}>
                Tipo de projeto<span className={styles.required}>*</span>
              </label>
              <select
                id="tipoProjeto"
                name="tipoProjeto"
                className={`${styles.select} ${errors.tipoProjeto ? styles.inputError : ''}`}
                value={form.tipoProjeto}
                onChange={(e) => updateField('tipoProjeto', e.target.value)}
                aria-invalid={!!errors.tipoProjeto}
                aria-describedby={errors.tipoProjeto ? 'erro-tipo' : undefined}
                disabled={status === 'sending'}
              >
                <option value="" disabled>
                  Selecione uma opção
                </option>
                {projectTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.tipoProjeto && (
                <span id="erro-tipo" className={styles.errorText}>
                  {errors.tipoProjeto}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="mensagem" className={styles.label}>
                Mensagem<span className={styles.required}>*</span>
              </label>
              <textarea
                id="mensagem"
                name="mensagem"
                className={`${styles.textarea} ${errors.mensagem ? styles.inputError : ''}`}
                placeholder="Conte um pouco sobre o seu projeto..."
                value={form.mensagem}
                onChange={(e) => updateField('mensagem', e.target.value)}
                aria-invalid={!!errors.mensagem}
                aria-describedby={errors.mensagem ? 'erro-mensagem' : undefined}
                disabled={status === 'sending'}
              />
              {errors.mensagem && (
                <span id="erro-mensagem" className={styles.errorText}>
                  {errors.mensagem}
                </span>
              )}
            </div>

            {/* Consentimento LGPD */}
            <label className={styles.consent}>
              <input
                type="checkbox"
                checked={form.consentimento}
                onChange={(e) =>
                  updateField('consentimento', e.target.checked)
                }
                disabled={status === 'sending'}
                aria-invalid={!!errors.consentimento}
                aria-describedby={errors.consentimento ? 'erro-consent' : undefined}
              />
              <span>
                Li e concordo com a{' '}
                <a
                  href="/politica-de-privacidade"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Política de Privacidade
                </a>{' '}
                e autorizo o tratamento dos meus dados para o atendimento da
                minha solicitação.
              </span>
            </label>
            {errors.consentimento && (
              <span id="erro-consent" className={styles.consentError}>
                {errors.consentimento}
              </span>
            )}

            {status === 'success' && (
              <div
                className={`${styles.feedback} ${styles.feedbackSuccess}`}
                role="status"
                aria-live="polite"
              >
                <span className={styles.feedbackDot} />
                <span>
                  Mensagem enviada com sucesso. Em breve entraremos em contato.
                </span>
              </div>
            )}

            {status === 'error' && (
              <div
                className={`${styles.feedback} ${styles.feedbackError}`}
                role="alert"
                aria-live="assertive"
              >
                <span className={styles.feedbackDot} />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className={styles.submit}>
              <Button
                type="submit"
                variant="primary"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Enviando...' : 'Enviar mensagem'}
              </Button>
            </div>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
}