import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { institution, services, siteConfig } from "@/content";

export const metadata: Metadata = {
  title: "Contato e localização",
  description:
    "Endereço, telefone, WhatsApp e e-mail da Igreja Batista Bethel em Vila Isabel, Resende (RJ). Veja como chegar e os horários dos cultos.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  const { location, contact, social } = siteConfig;
  const waLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    "Olá! Gostaria de mais informações sobre a Igreja Batista Bethel em Resende."
  )}`;

  return (
    <PageShell
      eyebrow="Contato"
      title="Venha nos"
      accent="visitar."
      intro="Estamos em Vila Isabel, em Resende (RJ). Fale com a gente por telefone, WhatsApp ou e-mail, ou simplesmente apareça num dos nossos encontros."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <section aria-labelledby="onde" className="p-8 rounded-3xl bg-white border border-marinho/10 shadow-xs space-y-5">
          <h2 id="onde" className="text-2xl font-extrabold text-marinho">
            Onde estamos
          </h2>
          <address className="not-italic text-base text-marinho/85 leading-relaxed">
            <strong className="block text-marinho">{institution.legalName}</strong>
            {location.address}
            <br />
            {location.neighborhood}, {location.city}/{location.state}
            <br />
            CEP {location.cep}
            <br />
            <span className="text-sm text-marinho/70">Atrás do supermercado Atacadão</span>
          </address>
          <p className="text-sm text-marinho/70">CNPJ {institution.cnpj}</p>
          <p className="text-sm text-marinho/80">
            <strong className="text-marinho">Acessibilidade:</strong> rampa de acesso ao templo e demais espaços,
            banheiro adaptado e fraldário.
            <br />
            <strong className="text-marinho">De ônibus:</strong> o ônibus passa em frente à igreja; o ponto fica a cerca
            de 100 metros da entrada.
          </p>
          <a
            href={location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-6 py-2.5 rounded-full bg-cobalto hover:bg-cobalto/90 text-white font-bold text-sm"
          >
            Abrir no Google Maps (abre em nova aba)
          </a>
        </section>

        <section aria-labelledby="falar" className="p-8 rounded-3xl bg-white border border-marinho/10 shadow-xs space-y-5">
          <h2 id="falar" className="text-2xl font-extrabold text-marinho">
            Fale com a gente
          </h2>
          <ul className="space-y-3 text-base text-marinho/85">
            <li>
              <span className="font-bold text-marinho">Telefone e WhatsApp: </span>
              <a href={`tel:+${contact.whatsapp}`} className="text-cobalto underline underline-offset-4">
                {contact.phone}
              </a>
            </li>
            <li>
              <span className="font-bold text-marinho">E-mail: </span>
              <a href={`mailto:${contact.email}`} className="text-cobalto underline underline-offset-4">
                {contact.email}
              </a>
            </li>
            <li>
              <span className="font-bold text-marinho">Redes sociais: </span>
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="text-cobalto underline underline-offset-4">
                Instagram
              </a>
              {", "}
              <a href={social.youtube} target="_blank" rel="noopener noreferrer" className="text-cobalto underline underline-offset-4">
                YouTube
              </a>
              {" e "}
              <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="text-cobalto underline underline-offset-4">
                Facebook
              </a>
            </li>
          </ul>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-6 py-2.5 rounded-full bg-marinho hover:bg-marinho/90 text-white font-bold text-sm"
          >
            Chamar no WhatsApp (abre em nova aba)
          </a>
        </section>
      </div>

      <section aria-labelledby="horarios" className="mt-12">
        <h2 id="horarios" className="text-2xl font-extrabold text-marinho mb-4">
          Horários dos encontros
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <li key={service.id} className="p-5 rounded-2xl bg-white border border-marinho/10">
              <p className="text-xs font-bold text-cobalto uppercase tracking-widest">
                {service.day} · {service.time}
              </p>
              <p className="text-base font-bold text-marinho mt-1">{service.title}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-marinho/70">
          Mais detalhes em{" "}
          <Link href="/cultos" className="font-bold text-cobalto underline underline-offset-4">
            Cultos
          </Link>
          .
        </p>
      </section>
    </PageShell>
  );
}
