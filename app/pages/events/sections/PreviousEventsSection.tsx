import type { IeeeEvent } from "~/features/events/events.types";
import PreviousEventCard from "../components/PreviousEventCard";

interface PreviousEventsSectionProps {
  id: string;
  events: IeeeEvent[];
}

/** Figma: "PREVIOUS EVENTS" title + "Frame 132" grid (3 cards per row). */
export default function PreviousEventsSection({ id, events }: PreviousEventsSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 px-4 pt-[59px] pb-20 sm:px-6 lg:pb-[129px]"
    >
      <h2
        id={`${id}-title`}
        className="text-center text-3xl font-bold text-[#440c7c] sm:text-4xl lg:text-5xl"
      >
        PREVIOUS EVENTS
      </h2>

      <ul className="mx-auto mt-12 grid max-w-[1304px] grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:mt-[86px] lg:grid-cols-3 lg:gap-y-[63px]">
        {events.map((event) => (
          <li key={event.slug}>
            <PreviousEventCard event={event} />
          </li>
        ))}
      </ul>
    </section>
  );
}
