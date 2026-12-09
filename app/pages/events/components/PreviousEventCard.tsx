import { Link } from "react-router";
import arrowLongIcon from "~/assets/icons/events/arrow-long-right.svg";
import type { IeeeEvent } from "~/features/events/events.types";
import EventMeta from "./EventMeta";

/** Figma: "Event card" in the Previous Events grid. The whole card links to the details page. */
export default function PreviousEventCard({ event }: { event: IeeeEvent }) {
  return (
    <Link
      to={`/events/${event.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#6c757d] bg-white transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a10a5]"
    >
      <div className="mx-[11px] mt-[25px] h-[240px] overflow-hidden rounded-[20px] sm:h-[296px]">
        <img
          src={event.poster}
          alt={event.name}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col items-start gap-[18px] px-[21px] pt-[42px] pb-6">
        <h3 className="text-xl font-bold text-[#440c7c] uppercase">{event.name}</h3>
        <EventMeta date={event.date} location={event.location.shortName} />
        <div className="min-h-[145px] space-y-[19px] text-base font-semibold text-black">
          {event.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <span className="mt-auto inline-flex items-center gap-2.5 p-2.5 text-[15px] font-bold text-[#440c7c]">
          Learn More
          <img
            src={arrowLongIcon}
            alt=""
            aria-hidden="true"
            width={29}
            height={29}
            className="transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
