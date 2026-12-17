// src/components/sections/ServiceIcons.tsx
// Ícones minimalistas em traço (stroke) para cada serviço.
// São apenas ícones decorativos — não reproduzem a logo oficial.

interface IconProps {
  className?: string;
}

/* Site institucional: janela de navegador com blocos de conteúdo */
export function IconSite({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* moldura da janela */}
      <rect x="4" y="8" width="40" height="32" rx="3" />
      {/* barra superior */}
      <line x1="4" y1="16" x2="44" y2="16" />
      {/* três pontinhos da barra */}
      <circle cx="10" cy="12" r="0.8" />
      <circle cx="14" cy="12" r="0.8" />
      <circle cx="18" cy="12" r="0.8" />
      {/* blocos de conteúdo */}
      <rect x="10" y="22" width="12" height="4" />
      <rect x="10" y="30" width="20" height="2.5" />
      <rect x="28" y="22" width="10" height="10" />
    </svg>
  );
}

/* Landing page: página com destaque e botão de ação */
export function IconLanding({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* retângulo da página (mais alto, vertical) */}
      <rect x="10" y="4" width="28" height="40" rx="3" />
      {/* bloco de headline */}
      <rect x="16" y="12" width="16" height="3" />
      <rect x="16" y="19" width="12" height="2" />
      {/* botão de CTA */}
      <rect x="16" y="27" width="16" height="6" rx="1.5" />
      {/* linha decorativa abaixo do botão */}
      <line x1="16" y1="38" x2="32" y2="38" />
    </svg>
  );
}

/* Sistema personalizado: engrenagem e blocos conectados */
export function IconSystem({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* engrenagem simplificada (círculo + 6 dentes) */}
      <circle cx="24" cy="20" r="7" />
      <line x1="24" y1="9" x2="24" y2="13" />
      <line x1="24" y1="27" x2="24" y2="31" />
      <line x1="13" y1="20" x2="17" y2="20" />
      <line x1="31" y1="20" x2="35" y2="20" />
      <line x1="16.2" y1="12.2" x2="19" y2="15" />
      <line x1="31.8" y1="12.2" x2="29" y2="15" />
      <line x1="16.2" y1="27.8" x2="19" y2="25" />
      <line x1="31.8" y1="27.8" x2="29" y2="25" />
      {/* base: conectores */}
      <line x1="14" y1="40" x2="34" y2="40" />
      <line x1="20" y1="40" x2="20" y2="36" />
      <line x1="28" y1="40" x2="28" y2="36" />
      <circle cx="20" cy="36" r="1.5" />
      <circle cx="28" cy="36" r="1.5" />
    </svg>
  );
}

/* Solução digital: camadas / blocos empilhados */
export function IconSolution({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* camada superior (losango/paralelogramo) */}
      <polygon points="24,6 40,14 24,22 8,14" />
      {/* camada do meio (linhas paralelas) */}
      <polyline points="8,22 24,30 40,22" />
      {/* camada inferior */}
      <polyline points="8,30 24,38 40,30" />
      {/* detalhe: pequeno brilho/estrela */}
      <line x1="24" y1="14" x2="24" y2="14.5" />
    </svg>
  );
}