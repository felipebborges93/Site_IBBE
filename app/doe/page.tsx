import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { CopyPixButton } from "@/components/home/CopyPixButton";
import { institution, siteConfig } from "@/content";

export const metadata: Metadata = {
  title: "Dízimos e ofertas | Igreja Batista Bethel em Resende",
  description:
    "Como contribuir com a Igreja Batista Bethel em Resende por PIX (CNPJ 04.198.205/0001-84) e para onde vão os recursos.",
  alternates: { canonical: "/doe" },
};

export default function DoePage() {
  const pixKey = siteConfig.contact.pixKey;

  return (
    <PageShell
      eyebrow="Dízimos e ofertas"
      title="Contribuir com"
      accent="alegria."
      intro="Toda contribuição é voluntária. Os recursos mantêm a igreja e financiam os projetos sociais que atendem famílias e crianças de Vila Isabel."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-10">
          <section aria-labelledby="destino">
            <h2 id="destino" className="text-2xl font-extrabold text-marinho mb-4">
              Para onde vão os recursos
            </h2>
            <ul className="space-y-4 text-base text-marinho/85 leading-relaxed">
              <li className="p-5 rounded-2xl bg-white border border-marinho/10">
                <strong className="block text-marinho">Manutenção da igreja</strong>
                Cultos presenciais, estrutura do templo, transmissões ao vivo e atividades abertas a toda a comunidade.
              </li>
              <li className="p-5 rounded-2xl bg-white border border-marinho/10">
                <strong className="block text-marinho">Ação social</strong>
                Cestas básicas, jantar das crianças do Bethel Kids e demais projetos descritos em{" "}
                <Link href="/acao-social" className="font-bold text-cobalto underline underline-offset-4">
                  Ação social
                </Link>
                .
              </li>
              <li className="p-5 rounded-2xl bg-white border border-marinho/10">
                <strong className="block text-marinho">Missões</strong>
                Apoio aos projetos missionários da igreja, como os almoços missionários listados na{" "}
                <Link href="/eventos" className="font-bold text-cobalto underline underline-offset-4">
                  agenda de eventos
                </Link>
                .
              </li>
            </ul>
          </section>

          <section aria-labelledby="duvidas">
            <h2 id="duvidas" className="text-2xl font-extrabold text-marinho mb-3">
              Dúvidas sobre contribuições
            </h2>
            <p className="text-base text-marinho/85 leading-relaxed">
              Aceitamos contribuições exclusivamente por PIX. Se tiver qualquer dúvida sobre o uso dos recursos ou
              precisar confirmar os dados da instituição, escreva para{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-bold text-cobalto underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>{" "}
              ou fale com a gente em{" "}
              <Link href="/contato" className="font-bold text-cobalto underline underline-offset-4">
                Contato
              </Link>
              .
            </p>
            <p className="mt-4 text-sm italic text-marinho/70">
              &ldquo;Cada um dê conforme determinou em seu coração, não com tristeza ou por obrigação, pois Deus ama
              quem dá com alegria.&rdquo; — 2 Coríntios 9:7
            </p>
          </section>
        </div>

        <aside
          aria-label="Dados para contribuição por PIX"
          className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white border border-marinho/10 shadow-md self-start text-center"
        >
          <span className="text-xs uppercase tracking-widest font-bold text-cobalto">Chave PIX oficial</span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-marinho mt-1 mb-4">Contribuir por PIX</h2>
          <div className="p-4 rounded-2xl bg-gelo border border-marinho/10 mb-5">
            <span className="text-xs uppercase font-bold text-marinho/60 block mb-1">Chave (CNPJ)</span>
            <div className="font-mono text-lg font-extrabold text-marinho tracking-wider select-all">{pixKey}</div>
            <span className="text-sm text-marinho/70 block mt-2">Favorecido: {institution.legalName}</span>
          </div>
          <div className="flex justify-center">
            <CopyPixButton pixKey={pixKey} />
          </div>
          <p className="text-xs text-marinho/60 mt-4">
            Confira no aplicativo do seu banco se o nome do favorecido é {institution.legalName} antes de confirmar.
          </p>
        </aside>
      </div>
    </PageShell>
  );
}
