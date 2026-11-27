import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { events } from "@/content";

export const metadata: Metadata = {
  title: "Eventos e programação | Igreja Batista Bethel em Resende",
  description:
    "Agenda de eventos da Igreja Batista Bethel em Resende: celebrações, encontros, ações beneficentes e cultos especiais.",
  alternates: { canonical: "/eventos" },
};

export default function EventosPage() {
  return (
    <PageShell
      eyebrow="Programação"
      title="Próximos"
      accent="encontros."
      intro="Celebrações, encontros para famílias e casais, ações beneficentes e cultos especiais. Todos são abertos ao público."
    >
      <ul className="space-y-5">
        {events.map((event) => (
          <li key={event.id} className="p-6 sm:p-8 rounded-2xl bg-white border border-marinho/10 shadow-xs">
            <p className="text-xs font-bold text-cobalto uppercase tracking-widest">{event.date}</p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-marinho mt-1 mb-2">{event.title}</h2>
            <p className="text-sm sm:text-base text-marinho/80 leading-relaxed">{event.description}</p>
            <p className="text-sm text-marinho/70 mt-3">
              <span className="font-semibold">Local:</span> {event.location}
              {event.time ? ` · ${event.time}` : ""}
            </p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
