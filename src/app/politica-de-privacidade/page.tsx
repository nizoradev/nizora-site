// src/app/politica-de-privacidade/page.tsx
import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import { empresa } from '@/content/empresa';

export const metadata: Metadata = {
  title: 'Política de Privacidade — NIZORA',
  description:
    'Saiba como a NIZORA coleta, utiliza, armazena e protege os dados pessoais enviados pelo site, em conformidade com a LGPD.',
};

export default function PoliticaDePrivacidade() {
  return (
    <LegalPage
      eyebrow="Institucional"
      title="Política de Privacidade"
      updatedAt="17 de dezembro de 2026"
    >
      <p>
        A <strong>{empresa.nome}</strong> (doravante &ldquo;NIZORA&rdquo;,
        &ldquo;nós&rdquo; ou &ldquo;nosso&rdquo;), inscrita no CNPJ sob o nº{' '}
        <strong>{empresa.cnpj}</strong>, com sede em{' '}
        <strong>{empresa.endereco}</strong>, respeita a sua privacidade e está
        comprometida com a proteção dos seus dados pessoais em conformidade com
        a{' '}
        <strong>
          Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD)
        </strong>
        .
      </p>

      <p>
        Esta Política explica quais dados coletamos, como os utilizamos, com
        quem compartilhamos, por quanto tempo guardamos e como você pode
        exercer seus direitos.
      </p>

      <h2>1. Quem é a controladora dos dados</h2>
      <p>
        A controladora dos dados pessoais tratados por meio deste site é a{' '}
        <strong>{empresa.nomeCurto}</strong>, que pode ser contatada pelo
        e-mail{' '}
        <a href={`mailto:${empresa.emailContato}`}>{empresa.emailContato}</a>.
      </p>
      <p>
        Encarregado pelo Tratamento de Dados Pessoais (DPO):{' '}
        <strong>{empresa.dpoNome}</strong> —{' '}
        <a href={`mailto:${empresa.emailPrivacidade}`}>
          {empresa.emailPrivacidade}
        </a>
        .
      </p>

      <h2>2. Dados pessoais que coletamos</h2>
      <h3>2.1. Dados fornecidos por você</h3>
      <p>
        Ao preencher o formulário de contato do site, você nos fornece
        voluntariamente os seguintes dados:
      </p>
      <ul>
        <li><strong>Nome</strong></li>
        <li><strong>E-mail</strong></li>
        <li><strong>Empresa</strong> (opcional)</li>
        <li><strong>Tipo de projeto</strong></li>
        <li><strong>Mensagem</strong></li>
        <li>
          <strong>Registro do consentimento</strong> (data e hora em que você
          marcou a caixa de aceite)
        </li>
      </ul>

      <h3>2.2. Dados coletados automaticamente</h3>
      <p>
        Ao navegar pelo site, podem ser coletados dados técnicos anônimos, como
        endereço IP, tipo de navegador, dispositivo, páginas visitadas e
        data/hora de acesso, por meio de ferramentas de análise de tráfego
        (quando ativas) e cookies estritamente necessários ao funcionamento do
        site.
      </p>

      <h2>3. Finalidade e base legal do tratamento</h2>
      <p>Os seus dados são utilizados para as seguintes finalidades:</p>
      <ul>
        <li>
          <strong>
            Responder à sua solicitação de contato e elaborar propostas
            comerciais:
          </strong>{' '}
          base legal no <strong>consentimento</strong> (art. 7º, I da LGPD) e na{' '}
          <strong>execução de procedimentos preliminares ao contrato</strong>{' '}
          (art. 7º, V).
        </li>
        <li>
          <strong>Enviar a resposta ao seu e-mail:</strong> mediante o endereço
          informado no formulário, quando o retorno é solicitado pelo nosso
          time.
        </li>
        <li>
          <strong>Melhorar a experiência do site:</strong> com dados técnicos
          anônimos e estatísticas agregadas.
        </li>
        <li>
          <strong>Cumprimento de obrigações legais ou regulatórias:</strong>{' '}
          quando aplicável.
        </li>
      </ul>

      <h2>4. Compartilhamento de dados</h2>
      <p>
        Não vendemos nem alugamos os seus dados. Os dados podem ser
        compartilhados exclusivamente com fornecedores que atuam como{' '}
        <strong>operadores</strong> para viabilizar o funcionamento do site:
      </p>
      <ul>
        <li><strong>Supabase</strong> — banco de dados e armazenamento de arquivos.</li>
        <li><strong>Vercel</strong> — hospedagem e publicação do site.</li>
        <li><strong>Resend</strong> — envio de e-mails transacionais de resposta.</li>
      </ul>
      <p>
        Todos os fornecedores adotam medidas técnicas e administrativas de
        segurança compatíveis com a LGPD.
      </p>

      <h2>5. Por quanto tempo guardamos os dados</h2>
      <p>
        Os dados de contato são mantidos pelo tempo necessário ao atendimento
        da sua solicitação e ao cumprimento de obrigações legais. Após esse
        período, são excluídos ou anonimizados, salvo quando a lei exigir prazo
        superior.
      </p>

      <h2>6. Seus direitos como titular</h2>
      <p>Nos termos do art. 18 da LGPD, você tem direito a:</p>
      <ul>
        <li>Confirmar a existência de tratamento dos seus dados;</li>
        <li>Acessar os dados que temos sobre você;</li>
        <li>Corrigir dados incompletos, inexatos ou desatualizados;</li>
        <li>
          Solicitar a anonimização, bloqueio ou eliminação de dados
          desnecessários;
        </li>
        <li>Revogar o consentimento a qualquer momento;</li>
        <li>Exercer o direito à portabilidade;</li>
        <li>
          Obter informações sobre as entidades com as quais compartilhamos
          dados.
        </li>
      </ul>
      <p>
        Para exercer qualquer um desses direitos, entre em contato pelo e-mail{' '}
        <a href={`mailto:${empresa.emailPrivacidade}`}>
          {empresa.emailPrivacidade}
        </a>
        . Responderemos no prazo legal.
      </p>

      <h2>7. Segurança dos dados</h2>
      <p>
        Adotamos medidas técnicas e administrativas para proteger os dados
        contra acessos não autorizados, perda, alteração ou destruição. Entre
        elas: criptografia em trânsito (HTTPS/TLS), controle de acesso no banco
        de dados (Row Level Security) e limitação de acesso às credenciais
        administrativas.
      </p>

      <h2>8. Cookies</h2>
      <p>
        O site utiliza cookies estritamente necessários ao seu funcionamento.
        Para detalhes, consulte a{' '}
        <a href="/politica-de-cookies">Política de Cookies</a>.
      </p>

      <h2>9. Alterações desta Política</h2>
      <p>
        Esta Política pode ser atualizada periodicamente. A versão vigente será
        sempre publicada nesta página, com a data da última atualização.
      </p>

      <h2>10. Contato</h2>
      <p>
        Em caso de dúvidas sobre esta Política ou sobre o tratamento dos seus
        dados, entre em contato:
      </p>
      <blockquote>
        <strong>{empresa.nomeCurto}</strong>
        <br />
        E-mail:{' '}
        <a href={`mailto:${empresa.emailPrivacidade}`}>
          {empresa.emailPrivacidade}
        </a>
        <br />
        Site: <a href="/">{empresa.site}</a>
      </blockquote>
    </LegalPage>
  );
}