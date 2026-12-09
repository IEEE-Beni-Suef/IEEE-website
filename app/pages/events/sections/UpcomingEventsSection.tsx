import type { IeeeEvent } from "~/features/events/events.types";
import CarouselArrow from "../components/CarouselArrow";
import UpcomingEventCard from "../components/UpcomingEventCard";
import { useHorizontalCarousel } from "../hooks/useHorizontalCarousel";

interface UpcomingEventsSectionProps {
  id: string;
  events: IeeeEvent[];
}

/** Figma: "Frame 126" — UPCOMING EVENTS title + horizontal carousel. */
export default function UpcomingEventsSection({ id, events }: UpcomingEventsSectionProps) {
  const { trackRef, canScrollPrevious, canScrollNext, updateButtons, scrollByCard } =
    useHorizontalCarousel<HTMLUListElement>();

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 px-4 pt-[45px] sm:px-6">
      <h2
        id={`${id}-title`}
        className="text-center text-3xl font-bold text-[#440c7c] sm:text-4xl lg:text-5xl"
      >
        UPCOMING EVENTS
      </h2>

      <div className="relative mx-auto mt-10 max-w-[1300px] lg:mt-[63px]">
        <ul
          ref={trackRef}
          onScroll={updateButtons}
          className="flex snap-x snap-mandatory gap-10 overflow-x-auto scroll-smooth pb-4 [&>li:first-child]:ms-auto [&>li:last-child]:me-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {events.map((event) => (
            <li key={event.slug} className="w-[min(482px,85vw)] shrink-0 snap-start">
              <UpcomingEventCard event={event} />
            </li>
          ))}
        </ul>

        {(canScrollPrevious || canScrollNext) && (
          <div className="pointer-events-none absolute inset-x-[23px] top-[314px] hidden justify-between sm:flex">
            <div className="pointer-events-auto">
              <CarouselArrow direction="previous" disabled={!canScrollPrevious} onClick={() => scrollByCard(-1)} />
            </div>
            <div className="pointer-events-auto">
              <CarouselArrow direction="next" disabled={!canScrollNext} onClick={() => scrollByCard(1)} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
