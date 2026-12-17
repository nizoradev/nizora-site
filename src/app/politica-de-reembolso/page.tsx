// src/app/politica-de-reembolso/page.tsx
import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import { empresa } from '@/content/empresa';

export const metadata: Metadata = {
  title: 'Política de Reembolso — NIZORA',
  description:
    'Conheça as regras de cancelamento e reembolso dos serviços de desenvolvimento web e soluções digitais da NIZORA.',
};

export default function PoliticaDeReembolso() {
  return (
    <LegalPage
      eyebrow="Institucional"
      title="Política de Reembolso"
      updatedAt="17 de dezembro de 2026"
    >
      <p>
        Esta Política de Reembolso estabelece as condições para cancelamento e
        devolução de valores referentes aos serviços de desenvolvimento web e
        soluções digitais prestados pela <strong>{empresa.nomeCurto}</strong>.
        Ela complementa os <a href="/termos-de-uso">Termos de Uso</a> e segue o{' '}
        <strong>Código de Defesa do Consumidor (CDC)</strong> e a legislação
        vigente.
      </p>

      <h2>1. Direito de arrependimento (7 dias)</h2>
      <p>
        Nos termos do art. 49 do CDC, quando a contratação ocorrer fora do
        estabelecimento comercial (por internet, telefone ou e-mail), você tem
        direito de desistir do contrato em até <strong>7 (sete) dias
        corridos</strong>, contados da assinatura da proposta ou do contrato, ou
        do recebimento do serviço, o que ocorrer por último.
      </p>
      <p>
        Para exercer o direito de arrependimento, basta nos comunicar por e-mail
        dentro desse prazo. Nesse caso, os valores pagos serão devolvidos
        integralmente, desde que o serviço ainda não tenha sido iniciado.
      </p>

      <h2>2. Cancelamento após o início dos trabalhos</h2>
      <p>
        Após o prazo de arrependimento ou após o início efetivo do
        desenvolvimento do projeto, o reembolso será{' '}
        <strong>proporcional</strong> ao que ainda não foi executado.
      </p>
      <p>
        Para calcular o valor a devolver, consideramos o percentual do projeto
        já concluído e entregue (etapas aprovadas pelo cliente, telas
        desenvolvidas, sistemas implementados etc.) sobre o valor total
        contratado. O valor correspondente às etapas concluídas{' '}
        <strong>não é reembolsável</strong>; o valor referente às etapas ainda
        não executadas será devolvido proporcionalmente.
      </p>

      <h3>Exemplo prático</h3>
      <ul>
        <li>
          Projeto contratado por R$ 10.000,00, com pagamento de 50% (R$ 5.000,00)
          na aprovação.
        </li>
        <li>
          O cliente cancela quando 30% do escopo já foi desenvolvido e
          entregue.
        </li>
        <li>Valor já executado: 30% de R$ 10.000,00 = R$ 3.000,00.</li>
        <li>Valor pago pelo cliente: R$ 5.000,00.</li>
        <li>
          Valor a reembolsar: R$ 5.000,00 − R$ 3.000,00 ={' '}
          <strong>R$ 2.000,00</strong>.
        </li>
      </ul>

      <h2>3. Reembolso da segunda parcela (50% na entrega)</h2>
      <p>
        A segunda parcela, prevista para a entrega final do projeto, só é
        cobrada quando o projeto é formalmente entregue. Se o projeto for
        cancelado antes da entrega final, a segunda parcela não será cobrada
        (ou, se já tiver sido paga antecipadamente por acordo entre as partes,
        será devolvida integralmente, pois a entrega correspondente ainda não
        ocorreu).
      </p>
      <p>
        Após a entrega final e a aprovação do projeto pelo cliente, não há
        reembolso, salvo em caso de defeito comprovado de desenvolvimento — que
        será corrigido dentro do prazo de suporte de 30 (trinta) dias previsto
        nos Termos de Uso.
      </p>

      <h2>4. Como solicitar o reembolso</h2>
      <p>
        Para solicitar o cancelamento e o reembolso, envie um e-mail para{' '}
        <a href={`mailto:${empresa.emailContato}`}>{empresa.emailContato}</a>{' '}
        com:
      </p>
      <ul>
        <li>Nome completo e dados do contrato ou proposta;</li>
        <li>Motivo do cancelamento;</li>
        <li>Forma de pagamento utilizada e comprovante, se houver.</li>
      </ul>
      <p>
        A NIZORA responderá em até <strong>5 dias úteis</strong> com a análise e
        o cálculo do valor a devolver. Após a confirmação do valor, o estorno
        será processado em até <strong>10 dias úteis</strong>.
      </p>

      <h2>5. Forma de devolução e prazos</h2>
      <ul>
        <li>
          <strong>Pix:</strong> devolução na mesma chave, em até 5 dias úteis
          após a confirmação.
        </li>
        <li>
          <strong>Transferência bancária:</strong> devolução na mesma conta de
          origem, em até 10 dias úteis.
        </li>
        <li>
          <strong>Cartão de crédito:</strong> o estorno é solicitado à operadora
          em até 10 dias úteis; o prazo para aparecer na fatura depende da
          operadora (normalmente de 1 a 2 faturas).
        </li>
        <li>
          <strong>Boleto:</strong> devolução por transferência bancária em até
          10 dias úteis.
        </li>
      </ul>

      <h2>6. Exceções (casos em que não há reembolso)</h2>
      <p>Não haverá reembolso quando:</p>
      <ul>
        <li>
          O projeto já tiver sido integralmente entregue e aprovado pelo
          cliente;
        </li>
        <li>
          As etapas já concluídas e entregues não forem passíveis de reversão;
        </li>
        <li>
          Houver descumprimento de obrigações pelo cliente (ex.: não envio de
          conteúdos ou acessos necessários), gerando atraso ou impossibilidade
          de entrega;
        </li>
        <li>
          O pedido de reembolso for feito após o prazo de arrependimento de 7
          dias, fora das hipóteses proporcionais previstas nesta Política.
        </li>
      </ul>

      <h2>7. Alterações desta Política</h2>
      <p>
        Esta Política pode ser atualizada periodicamente. A versão vigente será
        sempre publicada nesta página, com a data de atualização.
      </p>

      <h2>8. Contato</h2>
      <p>
        Em caso de dúvidas sobre esta Política de Reembolso, entre em contato:
      </p>
      <blockquote>
        <strong>{empresa.nomeCurto}</strong>
        <br />
        E-mail:{' '}
        <a href={`mailto:${empresa.emailContato}`}>{empresa.emailContato}</a>
        <br />
        Site: <a href="/">{empresa.site}</a>
      </blockquote>
    </LegalPage>
  );
}