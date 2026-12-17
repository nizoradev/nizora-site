// src/components/layout/ScrollToHash.tsx
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* Garante que, ao navegar para "/#secao" a partir de outra página,
   o scroll até a âncora aconteça depois que o conteúdo da home montar. */
export function ScrollToHash() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const id = decodeURIComponent(hash.replace('#', ''));

    // Tenta algumas vezes até o elemento existir (após a montagem da home)
    let tentativas = 0;
    const tentar = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      tentativas += 1;
      if (tentativas < 20) {
        setTimeout(tentar, 50);
      }
    };

    tentar();
  }, [pathname]);

  return null;
}