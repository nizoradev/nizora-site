// src/app/termos-de-uso/page.tsx
import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import { empresa } from '@/content/empresa';

export const metadata: Metadata = {
  title: 'Termos de Uso — NIZORA',
  description:
    'Conheça os Termos de Uso do site e dos serviços de desenvolvimento web e soluções digitais da NIZORA.',
};

export default function TermosDeUso() {
  return (
    <LegalPage
      eyebrow="Institucional"
      title="Termos de Uso"
      updatedAt="17 de dezembro de 2026"
    >
      <p>
        Bem-vindo ao site da <strong>{empresa.nome}</strong> (CNPJ nº{' '}
        <strong>{empresa.cnpj}</strong>, com sede em{' '}
        <strong>{empresa.endereco}</strong>). Ao acessar, navegar ou utilizar
        este site e nossos serviços, você concorda com os presentes Termos de
        Uso. Caso não concorde, recomendamos que não utilize o site.
      </p>

      <h2>1. Objeto</h2>
      <p>
        Estes Termos regulam o acesso e o uso do site da NIZORA, bem como as
        condições gerais para contratação dos serviços de desenvolvimento web e
        soluções digitais oferecidos pela empresa.
      </p>

      <h2>2. Uso do site</h2>
      <p>
        O usuário se compromete a utilizar o site de forma lícita, ética e em
        conformidade com a legislação vigente. É vedado:
      </p>
      <ul>
        <li>
          Utilizar o site para fins ilícitos, fraudulentos ou que violem
          direitos de terceiros;
        </li>
        <li>Tentar acessar áreas restritas sem autorização;</li>
        <li>
          Inserir conteúdo malicioso (vírus, scripts, etc.) ou realizar ataques
          de qualquer natureza;
        </li>
        <li>
          Copiar, reproduzir ou distribuir conteúdo do site sem autorização
          prévia por escrito.
        </li>
      </ul>

      <h2>3. Serviços oferecidos</h2>
      <p>
        A NIZORA oferece serviços de desenvolvimento web e soluções digitais,
        incluindo:
      </p>
      <ul>
        <li>
          <strong>Sites institucionais</strong> — desenvolvimento de sites
          profissionais para apresentar empresas e fortalecer marcas.
        </li>
        <li>
          <strong>Landing pages</strong> — páginas estratégicas para apresentar
          produtos, serviços e campanhas.
        </li>
        <li>
          <strong>Sistemas personalizados</strong> — sistemas web adaptados às
          necessidades e processos de cada negócio.
        </li>
        <li>
          <strong>Soluções digitais</strong> — criação de aplicações e
          ferramentas digitais para transformar ideias em projetos funcionais.
        </li>
      </ul>
      <p>
        O escopo detalhado de cada serviço será definido em proposta comercial
        e/ou contrato específico firmado entre a NIZORA e o cliente.
      </p>

      <h2>4. Orçamentos, propostas e contratação</h2>
      <p>
        Os orçamentos e simulações apresentados no site (incluindo o simulador
        de investimento) são <strong>estimativas iniciais</strong> e não
        constituem proposta vinculante. O valor final, o escopo, os prazos e as
        condições de entrega serão formalizados em proposta comercial e/ou
        contrato assinado pelas partes.
      </p>

      <h2>5. Pagamentos</h2>
      <p>
        Salvo condição diversa acordada por escrito, os projetos são cobrados da
        seguinte forma:
      </p>
      <ul>
        <li>
          <strong>50% do valor total</strong> na aprovação da proposta / início
          do projeto;
        </li>
        <li>
          <strong>50% do valor total</strong> na entrega final do projeto.
        </li>
      </ul>
      <p>
        Os pagamentos serão realizados pelos meios informados na proposta
        comercial. O atraso no pagamento poderá implicar suspensão da entrega
        até a regularização.
      </p>

      <h2>6. Prazos e entregas</h2>
      <p>
        Os prazos de desenvolvimento são definidos na proposta comercial e
        dependem do cumprimento das responsabilidades do cliente (envio de
        conteúdos, aprovações, acessos etc.). Atrasos no envio de materiais ou
        aprovações pelo cliente podem impactar o cronograma.
      </p>

      <h2>7. Suporte e correções</h2>
      <p>
        Após a entrega final, a NIZORA oferece <strong>30 (trinta) dias de
        suporte</strong> para correção de bugs e ajustes decorrentes de erros no
        desenvolvimento entregue. Novas funcionalidades, alterações de escopo ou
        melhorias não previstas na proposta original serão orçadas
        separadamente.
      </p>

      <h2>8. Propriedade intelectual</h2>
      <p>
        O código-fonte, os layouts e os materiais desenvolvidos pela NIZORA para
        o cliente são de propriedade do cliente após o pagamento integral do
        projeto, salvo disposição em contrário em contrato. A NIZORA mantém o
        direito de utilizar o projeto em seu portfólio, salvo vedação expressa
        do cliente.
      </p>
      <p>
        A marca, o logotipo, os textos e os elementos visuais da NIZORA
        pertencem à empresa e não podem ser utilizados por terceiros sem
        autorização.
      </p>

      <h2>9. Limitação de responsabilidade</h2>
      <p>
        A NIZORA empenha-se em manter o site disponível e funcional, mas não se
        responsabiliza por interrupções decorrentes de falhas de terceiros
        (provedores de hospedagem, internet, serviços externos), caso fortuito
        ou força maior. A NIZORA também não se responsabiliza por danos
        indiretos, lucros cessantes ou perda de dados decorrentes do uso do
        site ou dos serviços, salvo dolo ou culpa comprovada.
      </p>

      <h2>10. Cancelamento e rescisão</h2>
      <p>
        O cliente poderá cancelar o projeto a qualquer momento, mediante
        comunicação por escrito. Valores já pagos referentes a etapas
        concluídas não serão reembolsados. A NIZORA poderá rescindir o contrato
        em caso de inadimplência ou descumprimento das condições acordadas.
      </p>

      <h2>11. Links externos</h2>
      <p>
        O site pode conter links para sites de terceiros. A NIZORA não se
        responsabiliza pelo conteúdo, políticas ou práticas desses sites.
      </p>

      <h2>12. Alterações dos Termos de Uso</h2>
      <p>
        A NIZORA reserva-se o direito de alterar estes Termos a qualquer
        momento. A versão vigente estará sempre disponível nesta página, com a
        data de atualização. O uso continuado do site após as alterações
        implica aceitação dos novos termos.
      </p>

      <h2>13. Legislação aplicável e foro</h2>
      <p>
        Estes Termos são regidos pelas leis da República Federativa do Brasil.
        Fica eleito o foro da comarca de <strong>{empresa.cidadeUf}</strong>{' '}
        para dirimir quaisquer controvérsias decorrentes destes Termos, com
        renúncia a qualquer outro, por mais privilegiado que seja.
      </p>

      <h2>14. Contato</h2>
      <p>Em caso de dúvidas sobre estes Termos de Uso, entre em contato:</p>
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