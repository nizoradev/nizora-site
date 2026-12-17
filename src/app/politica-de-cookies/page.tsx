// src/app/politica-de-cookies/page.tsx
import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import { empresa } from '@/content/empresa';

export const metadata: Metadata = {
  title: 'Política de Cookies — NIZORA',
  description:
    'Saiba quais cookies o site da NIZORA utiliza, para que servem e como você pode gerenciá-los.',
};

export default function PoliticaDeCookies() {
  return (
    <LegalPage
      eyebrow="Institucional"
      title="Política de Cookies"
      updatedAt="17 de dezembro de 2026"
    >
      <p>
        Esta Política de Cookies explica como a{' '}
        <strong>{empresa.nomeCurto}</strong> utiliza cookies e tecnologias
        semelhantes (como armazenamento local do navegador) em seu site, em
        conformidade com a{' '}
        <strong>Lei Geral de Proteção de Dados (LGPD)</strong>.
      </p>

      <h2>1. O que são cookies</h2>
      <p>
        Cookies são pequenos arquivos de texto armazenados no seu navegador
        quando você visita um site. Eles ajudam o site a lembrar suas
        preferências, manter o funcionamento correto e, quando aplicável,
        coletar estatísticas de uso.
      </p>

      <h2>2. Categorias de cookies que utilizamos</h2>

      <h3>2.1. Cookies estritamente necessários</h3>
      <p>
        São indispensáveis para o funcionamento do site. Incluem, por exemplo, o
        registro da sua escolha no aviso de cookies (para não exibir o banner a
        cada visita) e a manutenção de sessão nas áreas administrativas.{' '}
        <strong>Não podem ser desativados</strong> sem comprometer o uso do
        site.
      </p>

      <h3>2.2. Cookies de análise (analytics)</h3>
      <p>
        Quando ativos, coletam dados anônimos e agregados sobre a navegação
        (páginas visitadas, origem do acesso, dispositivo), com o objetivo de
        entender o uso do site e melhorar a experiência. Só são ativados{' '}
        <strong>após o seu consentimento</strong> no banner de cookies.
      </p>

      <h3>2.3. Cookies de terceiros</h3>
      <p>
        O site pode incorporar serviços de terceiros (por exemplo, vídeos
        incorporados, mapas ou ferramentas de análise). Esses provedores podem
        definir seus próprios cookies, sujeitos às políticas de privacidade
        deles. Quando isso ocorrer, os nomes e finalidades serão listados na
        tabela abaixo.
      </p>

      <h2>3. Cookies utilizados neste site</h2>
      <ul>
        <li>
          <strong>nizora_cookie_consent</strong> — armazenamento local;
          finalidade: lembrar se você aceitou ou não os cookies de análise;
          duração: persistente (até você limpar o navegador).
        </li>
        <li>
          <strong>Cookies de sessão do Supabase</strong> — utilizados apenas na
          área administrativa (login do painel); finalidade: manter o
          administrador autenticado; duração: sessão.
        </li>
        <li>
          <strong>Vercel Web Analytics</strong> — métricas anônimas e agregadas
          coletadas no servidor da Vercel, sem uso de cookies de rastreamento
          individual.
        </li>
      </ul>

      <h2>4. Como gerenciar os cookies</h2>
      <p>Você pode, a qualquer momento:</p>
      <ul>
        <li>
          Revogar o consentimento de cookies de análise limpando o armazenamento
          local do site no seu navegador (o banner aparecerá novamente na
          próxima visita);
        </li>
        <li>
          Bloquear ou excluir cookies nas configurações do seu navegador (Chrome,
          Firefox, Safari, Edge etc.);
        </li>
        <li>
          Navegar em modo anônimo/privado, que não mantém cookies entre sessões.
        </li>
      </ul>
      <p>
        A desativação de cookies estritamente necessários pode prejudicar o
        funcionamento do site e de áreas restritas.
      </p>

      <h2>5. Alterações desta Política</h2>
      <p>
        Esta Política pode ser atualizada periodicamente. A versão vigente será
        sempre publicada nesta página, com a data de atualização.
      </p>

      <h2>6. Mais informações</h2>
      <p>
        Para detalhes sobre o tratamento de dados pessoais, consulte a{' '}
        <a href="/politica-de-privacidade">Política de Privacidade</a>. Em caso
        de dúvidas, entre em contato pelo e-mail{' '}
        <a href={`mailto:${empresa.emailPrivacidade}`}>
          {empresa.emailPrivacidade}
        </a>
        .
      </p>
    </LegalPage>
  );
}