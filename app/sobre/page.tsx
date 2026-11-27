import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { institution, siteConfig } from "@/content";

export const metadata: Metadata = {
  title: "Sobre nós | Igreja Batista Bethel em Resende",
  description:
    "Conheça a missão, a visão e os valores da Igreja Batista Bethel em Resende (RJ), uma igreja batista fundada em 2000 e presente em Vila Isabel.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <PageShell
      eyebrow="Sobre nós"
      title="Uma igreja feita de"
      accent="pessoas."
      intro="A Igreja Batista Bethel em Resende (IBBE) é uma comunidade cristã batista que serve a cidade de Resende, no Rio de Janeiro, a partir do bairro Vila Isabel."
    >
      <div className="space-y-16">
        <section aria-labelledby="quem-somos" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-marinho/85 leading-relaxed">
            <h2 id="quem-somos" className="text-2xl sm:text-3xl font-extrabold text-marinho">
              Quem somos
            </h2>
            <p>
              Fundada em {siteConfig.foundationDate}, a IBBE nasceu do sonho de um grupo de pioneiros que quis levar o
              evangelho e o cuidado com as pessoas para o seu bairro. Carinhosamente, muita gente nos conhece como a{" "}
              &ldquo;{siteConfig.nickname}&rdquo;.
            </p>
            <p>
              Somos uma igreja de portas abertas: acolhemos quem já caminha com Deus e quem está só procurando
              respostas, sem exigir que a pessoa seja membro ou tenha qualquer preparo para participar de um culto.
            </p>
            <p>
              Nossa vida em comunidade acontece nos cultos de domingo, na Escola Bíblica Dominical, nos Pequenos
              Grupos que se reúnem nos lares durante a semana, nos ministérios e nas ações sociais que cuidam de
              famílias e crianças de Vila Isabel e arredores.
            </p>
            <p>
              <Link href="/nossa-historia" className="font-bold text-cobalto underline underline-offset-4 hover:text-marinho">
                Leia a nossa história completa
              </Link>
              .
            </p>
          </div>

          <aside
            aria-label="Dados da instituição"
            className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white border border-marinho/10 shadow-xs self-start"
          >
            <h2 className="text-lg font-extrabold text-marinho mb-4">Dados da instituição</h2>
            <dl className="space-y-3 text-sm text-marinho/85">
              <div>
                <dt className="font-bold text-marinho">Razão social</dt>
                <dd>{institution.legalName}</dd>
              </div>
              <div>
                <dt className="font-bold text-marinho">CNPJ</dt>
                <dd>{institution.cnpj}</dd>
              </div>
              <div>
                <dt className="font-bold text-marinho">Fundação</dt>
                <dd>{siteConfig.foundationDate}</dd>
              </div>
              <div>
                <dt className="font-bold text-marinho">Endereço</dt>
                <dd>
                  {siteConfig.location.address}, {siteConfig.location.neighborhood}, {siteConfig.location.city}/
                  {siteConfig.location.state}, CEP {siteConfig.location.cep}
                </dd>
              </div>
              <div>
                <dt className="font-bold text-marinho">Contato</dt>
                <dd>
                  {siteConfig.contact.phone}
                  <br />
                  {siteConfig.contact.email}
                </dd>
              </div>
            </dl>
          </aside>
        </section>

        <section aria-labelledby="missao-visao" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-3xl bg-white border border-marinho/10 shadow-xs">
            <h2 id="missao-visao" className="text-2xl font-extrabold text-marinho mb-3">
              Missão
            </h2>
            <p className="text-base text-marinho/85 leading-relaxed">{institution.mission}</p>
          </div>
          <div className="p-8 rounded-3xl bg-white border border-marinho/10 shadow-xs">
            <h2 className="text-2xl font-extrabold text-marinho mb-3">Visão</h2>
            <p className="text-base text-marinho/85 leading-relaxed">{institution.vision}</p>
          </div>
        </section>

        <section aria-labelledby="valores">
          <h2 id="valores" className="text-2xl sm:text-3xl font-extrabold text-marinho mb-6">
            Nossos valores
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {institution.values.map((value) => (
              <li key={value} className="p-5 rounded-2xl bg-white border border-marinho/10 text-sm sm:text-base text-marinho/85 leading-relaxed">
                {value}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="o-que-fazemos" className="p-8 sm:p-10 rounded-3xl bg-marinho text-white">
          <h2 id="o-que-fazemos" className="text-2xl sm:text-3xl font-extrabold mb-4">
            O que fazemos
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base">
            <li>
              <Link href="/cultos" className="underline underline-offset-4 hover:text-ceu">
                Cultos e Escola Bíblica Dominical
              </Link>
            </li>
            <li>
              <Link href="/programas" className="underline underline-offset-4 hover:text-ceu">
                Ministérios e Pequenos Grupos
              </Link>
            </li>
            <li>
              <Link href="/acao-social" className="underline underline-offset-4 hover:text-ceu">
                Ação social em Vila Isabel
              </Link>
            </li>
            <li>
              <Link href="/oracao" className="underline underline-offset-4 hover:text-ceu">
                Pedidos de oração
              </Link>
            </li>
            <li>
              <Link href="/eventos" className="underline underline-offset-4 hover:text-ceu">
                Eventos e programação
              </Link>
            </li>
            <li>
              <Link href="/contato" className="underline underline-offset-4 hover:text-ceu">
                Como nos visitar
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
