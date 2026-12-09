import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { institution, siteConfig } from "@/content";

export const metadata: Metadata = {
  title: "Política de Privacidade e Proteção de Dados",
  description:
    "Como a Igreja Batista Bethel em Resende trata dados pessoais, pedidos de oração e conteúdo de terceiros, em conformidade com a LGPD (Lei nº 13.709/2018).",
  alternates: { canonical: "/privacidade" },
};

const sectionClass = "p-6 md:p-8 rounded-2xl border border-gelo";
const h2Class = "text-xl md:text-2xl font-bold text-marinho mb-3";
const ulClass = "list-disc pl-6 space-y-2 mt-3 text-marinho/80";

export default function PrivacidadePage() {
  return (
    <div className="py-12 md:py-20 bg-branco min-h-[70vh]">
      <Container size="md">
        <header className="mb-12 text-center md:text-left border-b border-gelo pb-8">
          <p className="text-cobalto font-bold text-sm tracking-wider uppercase mb-2">Transparência e respeito</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-marinho mb-4">
            Política de Privacidade e Proteção de Dados
          </h1>
          <p className="text-marinho/80 text-base md:text-lg leading-relaxed max-w-2xl">
            Na {siteConfig.name}, cada pessoa importa. Esta página explica quais dados tratamos, para quê, com quem eles
            passam pelo caminho e como você pode exercer seus direitos, conforme a Lei Geral de Proteção de Dados (LGPD,
            Lei nº 13.709/2018).
          </p>
          <p className="text-marinho/60 text-sm mt-3">Última atualização: 27 de novembro de 2026.</p>
        </header>

        <div className="space-y-8 text-marinho/85 leading-relaxed text-base">
          <section aria-labelledby="controlador" className={`${sectionClass} bg-gelo/40`}>
            <h2 id="controlador" className={h2Class}>
              1. Quem é o responsável pelos dados
            </h2>
            <p>
              O controlador dos dados tratados neste site é a <strong>{institution.legalName}</strong>, CNPJ{" "}
              {institution.cnpj}, com sede em {siteConfig.location.address}, {siteConfig.location.neighborhood},{" "}
              {siteConfig.location.city}/{siteConfig.location.state}, CEP {siteConfig.location.cep}. Para qualquer
              assunto de privacidade, o canal de contato é {siteConfig.contact.email}.
            </p>
          </section>

          <section aria-labelledby="sem-cadastro" className={`${sectionClass} bg-white shadow-xs`}>
            <h2 id="sem-cadastro" className={h2Class}>
              2. Sem cadastro de visitantes
            </h2>
            <p>
              Não pedimos cadastro nem login para visitar o site. Você pode ler sobre os cultos, os ministérios, a nossa
              história e a programação sem informar nenhum dado pessoal. Os únicos formulários são o de pedido de oração
              e os links de contato por WhatsApp e e-mail, descritos abaixo.
            </p>
          </section>

          <section aria-labelledby="oracao" className={`${sectionClass} bg-gelo/40`}>
            <h2 id="oracao" className={h2Class}>
              3. Pedidos de oração
            </h2>
            <p>
              O formulário de oração existe para que a equipe pastoral e de intercessão ore por você.
            </p>
            <ul className={ulClass}>
              <li>
                <strong>Dados coletados:</strong> o texto do pedido (até 140 caracteres), o seu primeiro nome (apenas
                se você não marcar envio anônimo), a indicação de anonimato, a sua escolha sobre exibição no telão e a
                data e hora do envio.
              </li>
              <li>
                <strong>Dado sensível:</strong> o conteúdo de um pedido pode revelar convicção religiosa ou informações
                de saúde, que a LGPD trata como dados sensíveis. Por isso, tratamos o pedido com base no seu{" "}
                <strong>consentimento</strong>, dado ao enviar o formulário. Evite incluir dados de terceiros que não
                queiram ser identificados.
              </li>
              <li>
                <strong>Anonimato:</strong> no envio anônimo, nenhum nome é guardado junto ao pedido, e o banco de dados
                impede o registro de nome nesses casos.
              </li>
              <li>
                <strong>Moderação:</strong> todo pedido passa por moderação pastoral antes de qualquer leitura em
                público.
              </li>
              <li>
                <strong>Telão nos cultos:</strong> só exibimos o pedido quando você marca, de forma expressa, a opção de
                autorização. Pedidos anônimos ou sem autorização não são exibidos no telão.
              </li>
            </ul>
          </section>

          <section aria-labelledby="terceiros" className={`${sectionClass} bg-white shadow-xs`}>
            <h2 id="terceiros" className={h2Class}>
              4. Com quem os dados passam
            </h2>
            <p>
              Não vendemos nem cedemos dados a empresas para fins comerciais. Para o site funcionar, usamos prestadores
              de serviço (operadores) que tratam dados em nosso nome, e alguns deles podem armazenar ou processar dados
              fora do Brasil:
            </p>
            <ul className={ulClass}>
              <li>
                <strong>Supabase:</strong> banco de dados onde os pedidos de oração são armazenados e onde fica o login
                da equipe pastoral.
              </li>
              <li>
                <strong>Vercel:</strong> hospedagem do site.
              </li>
              <li>
                <strong>Cloudflare:</strong> gerenciamento do domínio (DNS) e entrega segura do site.
              </li>
              <li>
                <strong>n8n:</strong> ferramenta de automação que recebe cada novo pedido para avisar a equipe de
                intercessão (por exemplo, por mensagem), com o texto do pedido e, quando houver, o primeiro nome.
              </li>
            </ul>
          </section>

          <section aria-labelledby="cookies" className={`${sectionClass} bg-gelo/40`}>
            <h2 id="cookies" className={h2Class}>
              5. Cookies e conteúdo de terceiros
            </h2>
            <p>
              Não usamos ferramentas de análise de comportamento nem pixels de redes sociais. Os cookies que nós
              definimos servem apenas para manter a sessão da equipe pastoral na área restrita.
            </p>
            <p className="mt-3">
              Se você clicar em <strong>Aceitar</strong> no aviso de cookies, carregamos a tag do{" "}
              <strong>Google Ads</strong>, que mede quantas pessoas chegam ao site depois de ver nossos anúncios. Ela
              pode definir cookies e enviar ao Google o endereço IP e dados da visita. Se você clicar em{" "}
              <strong>Recusar</strong>, nada disso é carregado. Sua escolha fica salva só neste navegador e você pode
              mudá-la limpando os dados do site.
            </p>
            <p className="mt-3">
              Algumas páginas incorporam conteúdo de terceiros: vídeos do <strong>YouTube</strong> (carregados no modo de
              privacidade ampliada, youtube-nocookie.com) e o mapa do <strong>Google Maps</strong>. Ao carregar ou
              reproduzir esse conteúdo, o Google pode coletar informações e definir cookies conforme as próprias
              políticas de privacidade. Os links para Instagram, Facebook, WhatsApp e Waze levam a serviços externos, com
              regras próprias.
            </p>
          </section>

          <section aria-labelledby="seguranca" className={`${sectionClass} bg-white shadow-xs`}>
            <h2 id="seguranca" className={h2Class}>
              6. Segurança e proteção contra spam
            </h2>
            <p>
              O site é servido por HTTPS. Para evitar abusos automatizados, o formulário de oração limita o número de
              envios por endereço IP. Para isso, calculamos uma sequência criptográfica irreversível (hash) do IP, usada
              apenas de forma temporária para a contagem. O IP em si não é gravado junto ao pedido.
            </p>
          </section>

          <section aria-labelledby="retencao" className={`${sectionClass} bg-gelo/40`}>
            <h2 id="retencao" className={h2Class}>
              7. Por quanto tempo guardamos
            </h2>
            <p>
              Guardamos os pedidos de oração por 1 (um) ano, contado a partir do envio. Você pode pedir a exclusão do seu
              pedido a qualquer momento, antes desse prazo, como explicado abaixo.
            </p>
          </section>

          <section aria-labelledby="direitos" className={`${sectionClass} bg-white shadow-xs`}>
            <h2 id="direitos" className={h2Class}>
              8. Seus direitos e como exercê-los
            </h2>
            <p>
              Você pode solicitar, a qualquer momento: confirmação de que tratamos seus dados, acesso, correção,
              anonimização ou exclusão, informação sobre com quem os dados foram compartilhados e a revogação do
              consentimento. Como pedidos anônimos não têm identificação, para localizar um pedido identificado
              precisamos que você informe o nome usado e a data aproximada do envio.
            </p>
            <div className="mt-4 p-4 bg-gelo/40 rounded-xl border border-gelo text-sm">
              <p className="font-semibold text-marinho mb-1">Fale com a nossa administração:</p>
              <p>
                <strong>E-mail:</strong> {siteConfig.contact.email}
              </p>
              <p>
                <strong>Telefone/WhatsApp:</strong> {siteConfig.contact.phone}
              </p>
              <p>
                <strong>Endereço:</strong> {siteConfig.location.address}, {siteConfig.location.neighborhood} —{" "}
                {siteConfig.location.city}/{siteConfig.location.state}
              </p>
            </div>
            <p className="mt-4 text-sm text-marinho/70">
              Se entender que o tratamento viola a lei, você também pode reclamar à Autoridade Nacional de Proteção de
              Dados (ANPD).
            </p>
          </section>

          <section aria-labelledby="mudancas" className={`${sectionClass} bg-gelo/30`}>
            <h2 id="mudancas" className={h2Class}>
              9. Mudanças nesta política
            </h2>
            <p>
              Podemos atualizar esta página quando o site ou a lei mudarem. A data da última atualização fica sempre no
              topo.
            </p>
          </section>

          <div className="pt-6 text-center">
            <Link href="/" className="inline-flex items-center text-sm font-semibold text-cobalto hover:underline gap-1">
              &larr; Voltar para a página inicial
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
