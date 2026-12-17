// src/app/page.tsx
import { Hero } from '@/components/sections/Hero';
import { Sobre } from '@/components/sections/Sobre';
import { Servicos } from '@/components/sections/Servicos';
import { Diferenciais } from '@/components/sections/Diferenciais';
import { Projetos } from '@/components/sections/Projetos';
import { Avaliacoes } from '@/components/sections/Avaliacoes';
import { Contato } from '@/components/sections/Contato';

export default function Home() {
  return (
    <main>
      <Hero />
      <Sobre />
      <Servicos />
      <Diferenciais />
      <Projetos />
      <Avaliacoes />
      <Contato />
    </main>
  );
}