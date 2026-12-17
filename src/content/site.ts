// src/content/site.ts
// =========================================================
// NIZORA — Conteúdo centralizado do site
// Todos os textos, links e listas ficam aqui.
// =========================================================

export const siteConfig = {
  name: 'NIZORA',
  slogan: 'Presença digital com propósito.',
  description:
    'Desenvolvimento web e soluções digitais personalizadas. Tecnologia, estratégia e design.',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

/* Os links usam "/#secao" para funcionar a partir de qualquer página
   (inclusive as páginas legais). Na home, o navegador rola suave até a
   seção; em outras páginas, volta para a home e rola até a âncora. */
export const navItems: NavItem[] = [
  { label: 'Início', href: '/#inicio' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Projetos', href: '/#projetos' },
  { label: 'Contato', href: '/#contato' },
];