import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { groups, ministries } from "@/content";

export const metadata: Metadata = {
  title: "Ministérios e Pequenos Grupos",
  description:
    "Conheça os ministérios e os Pequenos Grupos Multiplicadores (PGMs) da Igreja Batista Bethel em Resende, com horários e locais de encontro.",
  alternates: { canonical: "/programas" },
};

export default function ProgramasPage() {
  return (
    <PageShell
      eyebrow="Ministérios e grupos"
      title="Um lugar para servir e"
      accent="pertencer."
      intro="A vida da igreja acontece além do culto. Aqui estão os ministérios em que cada pessoa pode servir e os grupos que se reúnem nos lares durante a semana."
    >
      <div className="space-y-16">
        <section aria-labelledby="ministerios">
          <h2 id="ministerios" className="text-2xl sm:text-3xl font-extrabold text-marinho mb-3">
            Ministérios
          </h2>
          <p className="text-base sm:text-lg text-marinho/80 leading-relaxed max-w-3xl mb-8">
            Cada ministério existe para cuidar de um grupo de pessoas ou de uma necessidade da comunidade. Aqui, quem
            participa é chamado de servo: um voluntário da igreja que dedica parte do seu tempo a servir. Quem quiser
            fazer parte é bem-vindo. Fale com a gente pela página de{" "}
            <Link href="/contato" className="font-bold text-cobalto underline underline-offset-4 hover:text-marinho">
              contato
            </Link>
            .
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ministries.map((ministry) => (
              <li key={ministry.id} className="p-6 rounded-2xl bg-white border border-marinho/10 shadow-xs">
                <h3 className="text-xl font-extrabold text-marinho mb-2">{ministry.name}</h3>
                <p className="text-sm sm:text-base text-marinho/80 leading-relaxed">{ministry.description}</p>
                <dl className="mt-4 space-y-1 text-sm text-marinho/80">
                  {ministry.details.map((detail) => (
                    <div key={detail.label}>
                      <dt className="inline font-bold text-marinho">{detail.label}: </dt>
                      <dd className="inline">{detail.value}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="pgms">
          <h2 id="pgms" className="text-2xl sm:text-3xl font-extrabold text-marinho mb-3">
            Pequenos Grupos Multiplicadores (PGMs)
          </h2>
          <p className="text-base sm:text-lg text-marinho/80 leading-relaxed max-w-3xl mb-8">
            Os PGMs (Pequenos Grupos Multiplicadores) são reuniões em casas e na igreja, durante a semana, para comunhão, estudo da Palavra e oração.
            São o espaço onde as pessoas se conhecem pelo nome, compartilham a vida e são cuidadas de perto. Se você
            quer participar de um grupo, escolha o mais próximo e apareça, ou peça ajuda pelo WhatsApp da igreja.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {groups.map((group) => (
              <li key={group.id} className="p-6 rounded-2xl bg-white border border-marinho/10 shadow-xs">
                <h3 className="text-xl font-extrabold text-marinho">{group.name}</h3>
                <p className="text-xs font-bold text-cobalto uppercase tracking-widest mt-1">{group.meetingSchedule}</p>
                {group.description ? (
                  <p className="text-sm sm:text-base text-marinho/80 leading-relaxed mt-3">{group.description}</p>
                ) : null}
                <p className="text-sm text-marinho/70 mt-3">
                  <span className="font-semibold">Local:</span> {group.address}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
