import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { siteConfig } from "@/content";

export const metadata: Metadata = {
  title: "Ação social",
  description:
    "Cestas básicas, jantar para crianças, Projeto Doce Amor e Embaixadores do Rei: conheça os projetos sociais da Igreja Batista Bethel em Vila Isabel, Resende (RJ).",
  alternates: { canonical: "/acao-social" },
};

const projects = [
  {
    title: "Distribuição de cestas básicas",
    text: "Distribuímos cerca de 15 cestas básicas por mês a famílias em situação de vulnerabilidade em Vila Isabel e bairros vizinhos de Resende. O trabalho é do ministério de ação social, e qualquer pessoa pode pedir ajuda a um membro da igreja: todos estão orientados a encaminhar o pedido ao ministério.",
  },
  {
    title: "Jantar para as crianças",
    text: "Toda quinta-feira, logo depois do Bethel Kids, a igreja serve um jantar às crianças. São quase 100 crianças jantando conosco a cada semana. Os pais informam eventuais alergias no cadastro feito na inscrição.",
  },
  {
    title: "Projeto Doce Amor",
    text: "Aulas de culinária para meninas de 5 a 16 anos, combinadas com ensino bíblico e acolhimento. As aulas acontecem durante a semana, à noite, são gratuitas e ensinadas por duas chefs formadas em confeitaria. As inscrições são feitas com a irmã Elisangela.",
  },
  {
    title: "Embaixadores do Rei",
    text: "Organização missionária batista para meninos de 9 a 17 anos, com foco no desenvolvimento físico, moral e espiritual, no estudo da Bíblia, em missões e no serviço ao próximo. Os encontros são toda sexta-feira, às 19h30, na igreja.",
  },
];

export default function AcaoSocialPage() {
  const waLink = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    "Olá! Gostaria de colaborar com a Ação Social da Igreja Batista Bethel em Resende."
  )}`;

  return (
    <PageShell
      eyebrow="Amor em ação"
      title="Cuidar de pessoas é parte da nossa"
      accent="missão."
      intro="Um de nossos valores é amar e ajudar o próximo e envolver-se em atividades sociais. Estes são os projetos que mantemos em Vila Isabel."
    >
      <div className="space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 relative w-full h-[280px] sm:h-[380px] rounded-3xl overflow-hidden border border-marinho/10 shadow-md">
            <Image
              src="/images/acao_social.jpg"
              alt="Voluntários da igreja em atividade de ação social na comunidade"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {projects.map((project) => (
              <li key={project.title} className="p-6 rounded-2xl bg-white border border-marinho/10 shadow-xs">
                <h2 className="text-lg font-extrabold text-marinho mb-2">{project.title}</h2>
                <p className="text-sm text-marinho/80 leading-relaxed">{project.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <section aria-labelledby="como-ajudar" className="p-8 sm:p-10 rounded-3xl bg-marinho text-white">
          <h2 id="como-ajudar" className="text-2xl sm:text-3xl font-extrabold mb-4">
            Como você pode ajudar
          </h2>
          <ul className="space-y-2 text-white/85 leading-relaxed list-disc pl-5 max-w-2xl">
            <li>Ser voluntário nas atividades com as crianças e nas oficinas.</li>
            <li>Doar cestas básicas e produtos de higiene pessoal, os itens de que mais precisamos.</li>
            <li>
              Contribuir financeiramente pela{" "}
              <Link href="/doe" className="underline underline-offset-4 hover:text-ceu">
                página de doações
              </Link>
              .
            </li>
          </ul>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center min-h-[44px] px-6 py-2.5 rounded-full bg-cobalto hover:bg-cobalto/90 text-white font-bold text-sm"
          >
            Falar com a equipe pelo WhatsApp (abre em nova aba)
          </a>
        </section>
      </div>
    </PageShell>
  );
}
