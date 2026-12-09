import { Link } from "react-router";
import calendarIcon from "~/assets/icons/events/calendar-small.svg";
import arrowIcon from "~/assets/icons/events/arrow-right-dark.svg";
import type { IeeeEvent } from "~/features/events/events.types";
import { formatEventDate } from "~/features/events/events.utils";

/** Figma: "Explore More Events" card. The whole card links to that event. */
export default function MoreEventCard({ event }: { event: IeeeEvent }) {
  return (
    <Link
      to={`/events/${event.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border-[0.8px] border-[#e9e0ef] bg-white shadow-[0px_10px_30px_0px_#3b075b0f] transition-shadow hover:shadow-[0px_16px_36px_0px_#3b075b1f]"
    >
      <div className="h-48 overflow-hidden">
        <img
          src={event.poster}
          alt={event.name}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-[11px] leading-[16.5px] font-extrabold tracking-[1.1px] text-[#7026c5] uppercase">
          <img src={calendarIcon} alt="" aria-hidden="true" width={15} height={15} />
          <time dateTime={event.date}>{formatEventDate(event.date)}</time>
        </p>
        <h3 className="pt-4 text-xl leading-7 font-extrabold tracking-[-0.5px] text-[#25212b]">{event.name}</h3>
        <p className="pt-3 text-sm leading-6 text-[#746d79]">{event.heroDescription}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm leading-5 font-extrabold text-[#3b075b]">
          Learn More
          <img
            src={arrowIcon}
            alt=""
            aria-hidden="true"
            width={17}
            height={17}
            className="transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
