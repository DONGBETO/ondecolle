import { events } from "../data/event";
import EventCard from "./eventCard";


export default function EventsSection() {
  return (
        <section className="bg-brand-mist section-y">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        <h2 className="title-section font-extrabold text-brand-violet mb-12 text-center">
          NOS ÉVÉNEMENTS
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {events.map((event) => (
            <EventCard
              key={event.slug}
              title={event.title}
              image={event.image}
              duration={event.duration}
              description={event.description}
              href={`/actualites/evenements/${event.slug}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}