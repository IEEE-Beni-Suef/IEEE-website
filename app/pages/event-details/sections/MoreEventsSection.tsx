import type { IeeeEvent } from "~/features/events/events.types";
import SectionHeading from "../components/SectionHeading";
import MoreEventCard from "../components/MoreEventCard";

/** Figma: "Explore More Events" — the other events from app/data/events. */
export default function MoreEventsSection({ events }: { events: IeeeEvent[] }) {
  return (
    <section aria-labelledby="more-events-title" className="px-6 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        titleId="more-events-title"
        eyebrow="Keep exploring"
        title="Explore More Events"
        subtitle="Discover more opportunities to learn, connect, and build with the IEEE Beni Suef community."
      />
      <ul className="mx-auto grid max-w-[1216px] gap-6 pt-14 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <li key={event.slug}>
            <MoreEventCard event={event} />
          </li>
        ))}
      </ul>
    </section>
  );
}
