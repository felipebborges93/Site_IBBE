import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { formatEventDate, getPastEvents, getUpcomingEvents, type Event } from "@/content/events";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Eventos e programação",
  description:
    "Agenda de eventos da Igreja Batista Bethel em Resende: celebrações, encontros, ações beneficentes e cultos especiais.",
  alternates: { canonical: "/eventos" },
};

function EventCard({ event, past = false }: { event: Event; past?: boolean }) {
  return (
    <li
      className={`p-6 sm:p-8 rounded-2xl border shadow-xs ${
        past ? "bg-white/60 border-marinho/10" : "bg-white border-marinho/10"
      }`}
    >
      <p className="text-xs font-bold text-cobalto uppercase tracking-widest">{formatEventDate(event)}</p>
      <h3 className="text-xl sm:text-2xl font-extrabold text-marinho mt-1 mb-2">{event.title}</h3>
      <p className="text-sm sm:text-base text-marinho/80 leading-relaxed">{event.description}</p>
      <p className="text-sm text-marinho/70 mt-3">
        <span className="font-semibold">Local:</span> {event.location}
        {event.time ? ` · ${event.time}` : ""}
      </p>
    </li>
  );
}

export default function EventosPage() {
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();

  return (
    <PageShell
      eyebrow="Programação"
      title="Nossos"
      accent="encontros."
      intro="Celebrações, encontros para famílias e casais, ações beneficentes e cultos especiais da IBBE. Os cultos e grupos semanais estão em Cultos e Programas."
    >
      <div className="space-y-14">
        <section aria-labelledby="proximos">
          <h2 id="proximos" className="text-2xl sm:text-3xl font-extrabold text-marinho mb-6">
            Próximos eventos
          </h2>
          {upcoming.length > 0 ? (
            <ul className="space-y-5">
              {upcoming.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </ul>
          ) : (
            <p className="p-6 rounded-2xl bg-white border border-marinho/10 text-base text-marinho/80 leading-relaxed">
              Não há eventos especiais marcados no momento. Nossos cultos e grupos continuam acontecendo toda semana.
            </p>
          )}
        </section>

        {past.length > 0 ? (
          <section aria-labelledby="realizados">
            <h2 id="realizados" className="text-2xl sm:text-3xl font-extrabold text-marinho mb-6">
              Eventos realizados
            </h2>
            <ul className="space-y-5">
              {past.map((event) => (
                <EventCard key={event.id} event={event} past />
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </PageShell>
  );
}
