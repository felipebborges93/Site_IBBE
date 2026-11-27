import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { faqItems, services, siteConfig } from "@/content";

export const metadata: Metadata = {
  title: "Cultos e horários",
  description:
    "Horários dos cultos de domingo, da Escola Bíblica Dominical, do Bethel Kids e da reunião de oração da Igreja Batista Bethel em Vila Isabel, Resende (RJ).",
  alternates: { canonical: "/cultos" },
};

export default function CultosPage() {
  return (
    <PageShell
      eyebrow="Cultos e encontros"
      title="Venha como você está,"
      accent="venha em paz."
      intro="Estes são os encontros regulares da IBBE. Todos são abertos ao público e você não precisa ser membro nem avisar antes para participar."
    >
      <div className="space-y-16">
        <section aria-labelledby="horarios">
          <h2 id="horarios" className="text-2xl sm:text-3xl font-extrabold text-marinho mb-6">
            Horários
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((service) => (
              <li key={service.id} className="p-6 rounded-2xl bg-white border border-marinho/10 shadow-xs">
                <p className="text-xs font-bold text-cobalto uppercase tracking-widest">
                  {service.day} · {service.time}
                </p>
                <h3 className="text-xl font-extrabold text-marinho mt-1 mb-2">{service.title}</h3>
                <p className="text-sm sm:text-base text-marinho/80 leading-relaxed">{service.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="primeira-visita" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-marinho/85 leading-relaxed">
            <h2 id="primeira-visita" className="text-2xl sm:text-3xl font-extrabold text-marinho">
              Sua primeira visita
            </h2>
            <p>
              Nossos cultos reúnem pessoas de todas as idades, com louvor congregacional e uma mensagem baseada na
              Bíblia. Se você nunca entrou numa igreja evangélica, ou está voltando depois de muito tempo, a equipe de
              boas-vindas está na porta para recebê-lo, apresentar o espaço e ajudar com o que precisar.
            </p>
            <p>
              Não há código de vestimenta, e as crianças são bem-vindas: durante a pregação dos cultos de domingo, elas
              vão para o culto infantil. Além disso, toda quinta-feira, às 19h30, acontece o Bethel Kids, com atividades
              seguras e ensino bíblico adequado à idade. Os cultos duram entre 1h30 e 2h.
            </p>
            <p>
              Estamos em {siteConfig.location.address}, {siteConfig.location.neighborhood}, {siteConfig.location.city}/
              {siteConfig.location.state}. A rua é residencial e tranquila, com espaço para estacionar nas proximidades.
              O ônibus passa em frente à igreja e o ponto fica a cerca de 100 metros da entrada. O templo tem rampa de
              acesso, banheiro adaptado e fraldário. Veja o{" "}
              <a
                href={siteConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-cobalto underline underline-offset-4 hover:text-marinho"
              >
                mapa no Google Maps (abre em nova aba)
              </a>{" "}
              ou fale com a gente em{" "}
              <Link href="/contato" className="font-bold text-cobalto underline underline-offset-4 hover:text-marinho">
                Contato
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xl font-extrabold text-marinho">Perguntas frequentes</h2>
            {faqItems.map((item) => (
              <div key={item.id} className="p-5 rounded-2xl bg-white border border-marinho/10">
                <h3 className="text-base font-bold text-marinho mb-1">{item.question}</h3>
                <p className="text-sm text-marinho/80 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="ao-vivo" className="p-8 rounded-3xl bg-marinho text-white">
          <h2 id="ao-vivo" className="text-2xl font-extrabold mb-3">
            Não pode vir? Acompanhe online
          </h2>
          <p className="text-white/85 leading-relaxed max-w-2xl">
            Transmitimos nossos cultos e mantemos as mensagens gravadas no canal da igreja no YouTube. Você também pode
            enviar um{" "}
            <Link href="/oracao" className="underline underline-offset-4 hover:text-ceu">
              pedido de oração
            </Link>{" "}
            a qualquer momento, inclusive de forma anônima.
          </p>
          <a
            href={siteConfig.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center min-h-[44px] px-6 py-2.5 rounded-full bg-cobalto hover:bg-cobalto/90 text-white font-bold text-sm"
          >
            Abrir canal no YouTube (abre em nova aba)
          </a>
        </section>
      </div>
    </PageShell>
  );
}
