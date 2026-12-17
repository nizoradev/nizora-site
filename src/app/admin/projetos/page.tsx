// src/app/admin/projetos/page.tsx
'use client';

import { useEffect, useState, useCallback, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { supabaseClient } from '@/lib/supabaseClient';
import styles from './projetos.module.css';

interface Projeto {
  id: number;
  numero: string;
  nome: string;
  descricao: string;
  imagens: string[];
  ordem: number;
  ativo: boolean;
}

const emptyForm = {
  numero: '',
  nome: '',
  descricao: '',
  ordem: 0,
  ativo: true,
  imagens: [] as string[],
};

type FormState = typeof emptyForm;

export default function AdminProjetos() {
  const router = useRouter();

  const [projetos, setProjetos] = useState<Projeto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const loadProjects = useCallback(async () => {
    const { data: { user } } = await supabaseClient.auth.getUser();
    if (!user) {
      router.replace('/admin');
      return;
    }

    const { data: adminRow } = await supabaseClient
      .from('admins')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!adminRow) {
      setError('Sua conta não tem permissão de administrador.');
      setLoading(false);
      return;
    }

    const { data, error: listError } = await supabaseClient
      .from('projetos')
      .select('*')
      .order('ordem', { ascending: true });

    if (listError) {
      console.error(listError);
      setError('Não foi possível carregar os projetos.');
      setLoading(false);
      return;
    }

    setProjetos((data ?? []) as Projeto[]);
    setLoading(false);
  }, [router]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  function openCreate() {
    setEditingId(null);
    setForm({
      ...emptyForm,
      numero: String(projetos.length + 1).padStart(2, '0'),
      ordem: projetos.length + 1,
    });
    setModalOpen(true);
  }

  function openEdit(p: Projeto) {
    setEditingId(p.id);
    setForm({
      numero: p.numero,
      nome: p.nome,
      descricao: p.descricao,
      ordem: p.ordem,
      ativo: p.ativo,
      imagens: p.imagens ?? [],
    });
    setModalOpen(true);
  }

  async function handleUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);

    const MAX_MB = 5;
    const TIPOS_MIME = ['image/jpeg', 'image/png', 'image/webp'];
    const EXTENSOES = ['jpg', 'jpeg', 'png', 'webp'];

    const uploadedUrls: string[] = [];
    const erros: string[] = [];

    for (const file of Array.from(files)) {
      const ext = (file.name.split('.').pop() || '').toLowerCase();

      const tipoOk =
        TIPOS_MIME.includes(file.type) && EXTENSOES.includes(ext);

      if (!tipoOk) {
        erros.push(
          `"${file.name}" não é uma imagem válida. Use JPG, PNG ou WEBP.`
        );
        continue;
      }

      if (file.size > MAX_MB * 1024 * 1024) {
        erros.push(`"${file.name}" excede o limite de ${MAX_MB} MB.`);
        continue;
      }

      const slug = (form.nome || 'projeto')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      const fileName = `${slug}/${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}.${ext}`;

      const { error: upErr } = await supabaseClient.storage
        .from('projetos')
        .upload(fileName, file, { upsert: false });

      if (upErr) {
        console.error(upErr);
        erros.push(`Falha ao enviar "${file.name}".`);
        continue;
      }

      const { data: pub } = supabaseClient.storage
        .from('projetos')
        .getPublicUrl(fileName);

      if (pub?.publicUrl) {
        uploadedUrls.push(pub.publicUrl);
      }
    }

    if (uploadedUrls.length > 0) {
      setForm((prev) => ({
        ...prev,
        imagens: [...prev.imagens, ...uploadedUrls],
      }));
    }

    if (erros.length > 0) {
      setError(erros.join(' '));
    }

    setUploading(false);
  }

  function removeImage(url: string) {
    setForm((prev) => ({
      ...prev,
      imagens: prev.imagens.filter((u) => u !== url),
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.nome.trim() || !form.descricao.trim()) {
      setError('Preencha o nome e a descrição do projeto.');
      return;
    }

    setSaving(true);

    const payload = {
      numero: form.numero.trim() || '00',
      nome: form.nome.trim(),
      descricao: form.descricao.trim(),
      imagens: form.imagens,
      ordem: Number(form.ordem) || 0,
      ativo: form.ativo,
    };

    if (editingId) {
      const { error: updErr } = await supabaseClient
        .from('projetos')
        .update(payload)
        .eq('id', editingId);

      if (updErr) {
        console.error(updErr);
        setError('Não foi possível salvar as alterações.');
        setSaving(false);
        return;
      }
    } else {
      const { error: insErr } = await supabaseClient
        .from('projetos')
        .insert(payload);

      if (insErr) {
        console.error(insErr);
        setError('Não foi possível criar o projeto.');
        setSaving(false);
        return;
      }
    }

    setSaving(false);
    setModalOpen(false);
    await loadProjects();
  }

  async function toggleAtivo(p: Projeto) {
    const { error: updErr } = await supabaseClient
      .from('projetos')
      .update({ ativo: !p.ativo })
      .eq('id', p.id);

    if (updErr) {
      setError('Não foi possível alterar o status.');
      return;
    }
    setProjetos((prev) =>
      prev.map((x) => (x.id === p.id ? { ...x, ativo: !x.ativo } : x))
    );
  }

  async function deleteProject(p: Projeto) {
    const confirmou = window.confirm(
      `Excluir o projeto "${p.nome}"? Essa ação não pode ser desfeita.`
    );
    if (!confirmou) return;

    for (const url of p.imagens ?? []) {
      const marker = '/storage/v1/object/public/projetos/';
      const idx = url.indexOf(marker);
      if (idx !== -1) {
        const path = decodeURIComponent(url.slice(idx + marker.length));
        await supabaseClient.storage.from('projetos').remove([path]);
      }
    }

    const { error: delErr } = await supabaseClient
      .from('projetos')
      .delete()
      .eq('id', p.id);

    if (delErr) {
      console.error(delErr);
      setError('Não foi possível excluir o projeto.');
      return;
    }

    setProjetos((prev) => prev.filter((x) => x.id !== p.id));
  }

  if (loading) {
    return (
      <main className={styles.page}>
        <div className="container">
          <div className={styles.loading}>
            <span className={styles.spinner} />
            Carregando projetos...
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className="container">
        <div className={styles.topbar}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>Painel Administrativo</span>
            <h1 className={styles.title}>
              Gerenciar <span className={styles.titleAccent}>projetos</span>
            </h1>
          </div>

          <div className={styles.actionsBar}>
            <Link href="/admin/dashboard" className={styles.ghostButton}>
              ← Voltar às mensagens
            </Link>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={openCreate}
            >
              + Novo projeto
            </button>
          </div>
        </div>

        {error && (
          <div className={styles.errorBox} style={{ marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        <div className={styles.list}>
          {projetos.length === 0 ? (
            <div className={styles.empty}>
              <strong>Nenhum projeto cadastrado</strong>
              <span>
                Clique em &quot;+ Novo projeto&quot; para adicionar o primeiro.
              </span>
            </div>
          ) : (
            projetos.map((p) => (
              <article
                key={p.id}
                className={`${styles.projectCard} ${
                  !p.ativo ? styles.projectCardInactive : ''
                }`}
              >
                <div className={styles.thumb}>
                  {p.imagens && p.imagens.length > 0 ? (
                    <Image
                      src={p.imagens[0]}
                      alt={p.nome}
                      width={180}
                      height={112}
                      unoptimized
                    />
                  ) : (
                    <span>Sem imagem</span>
                  )}
                  {p.imagens && p.imagens.length > 1 && (
                    <span className={styles.thumbBadge}>
                      {p.imagens.length} fotos
                    </span>
                  )}
                </div>

                <div className={styles.projectInfo}>
                  <div className={styles.projectMeta}>
                    <span className={styles.projectNumber}>{p.numero}</span>
                    <span>·</span>
                    <span>Ordem {p.ordem}</span>
                    <span>·</span>
                    <span
                      className={`${styles.projectStatus} ${
                        p.ativo ? styles.statusActive : styles.statusInactive
                      }`}
                    >
                      <span className={styles.statusDot} />
                      {p.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </div>
                  <span className={styles.projectName}>{p.nome}</span>
                  <p className={styles.projectDesc}>{p.descricao}</p>
                </div>

                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.smallButton}
                    onClick={() => openEdit(p)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className={styles.smallButton}
                    onClick={() => toggleAtivo(p)}
                  >
                    {p.ativo ? 'Desativar' : 'Ativar'}
                  </button>
                  <button
                    type="button"
                    className={`${styles.smallButton} ${styles.smallButtonDanger}`}
                    onClick={() => deleteProject(p)}
                  >
                    Excluir
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {modalOpen && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className={styles.modal}>
            <h2 className={styles.modalTitle}>
              {editingId ? 'Editar projeto' : 'Novo projeto'}
            </h2>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label className={styles.label}>Número</label>
                  <input
                    className={styles.input}
                    value={form.numero}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, numero: e.target.value }))
                    }
                    placeholder="01"
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Nome do projeto</label>
                  <input
                    className={styles.input}
                    value={form.nome}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, nome: e.target.value }))
                    }
                    placeholder="Ex.: BravusCountry"
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Ordem</label>
                  <input
                    type="number"
                    className={styles.input}
                    value={form.ordem}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        ordem: Number(e.target.value),
                      }))
                    }
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Descrição</label>
                <textarea
                  className={styles.textarea}
                  value={form.descricao}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, descricao: e.target.value }))
                  }
                  placeholder="Descreva o projeto..."
                />
              </div>

              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={form.ativo}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, ativo: e.target.checked }))
                  }
                />
                Exibir no site (ativo)
              </label>

              <div className={styles.imagesSection}>
                <span className={styles.label}>
                  Imagens da galeria ({form.imagens.length})
                </span>

                {form.imagens.length > 0 && (
                  <div className={styles.imageList}>
                    {form.imagens.map((url) => (
                      <div key={url} className={styles.imageItem}>
                        <Image
                          src={url}
                          alt="Imagem do projeto"
                          width={96}
                          height={60}
                          unoptimized
                        />
                        <button
                          type="button"
                          className={styles.imageRemove}
                          onClick={() => removeImage(url)}
                          aria-label="Remover imagem"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <label className={styles.uploadButton}>
                  {uploading ? 'Enviando imagens...' : '+ Adicionar imagens'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    style={{ display: 'none' }}
                    onChange={(e) => handleUpload(e.target.files)}
                    disabled={uploading}
                  />
                </label>
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  className={styles.ghostButton}
                  onClick={() => setModalOpen(false)}
                  disabled={saving}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={styles.primaryButton}
                  disabled={saving || uploading}
                >
                  {saving ? 'Salvando...' : 'Salvar projeto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}