import { Link } from "react-router";
import arrowIcon from "~/assets/icons/events/arrow-down-mini.svg";
import type { IeeeEvent } from "~/features/events/events.types";
import EventMeta from "./EventMeta";

/** Figma: "Event card" inside the Upcoming Events carousel. */
export default function UpcomingEventCard({ event }: { event: IeeeEvent }) {
  const detailsPath = `/events/${event.slug}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#ccb5e3] bg-white">
      <Link
        to={detailsPath}
        className="mt-2 mr-3 ml-[11px] block h-[260px] overflow-hidden rounded-2xl border border-black sm:h-[360px]"
      >
        <img
          src={event.poster}
          alt={event.name}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-bottom"
        />
      </Link>

      <div className="flex flex-1 flex-col items-start gap-[15px] px-6 pt-[14px] pb-7 sm:px-8">
        <h3 className="text-xl font-bold text-[#440c7c] uppercase">
          <Link to={detailsPath} className="hover:underline">
            {event.name}
          </Link>
        </h3>
        <EventMeta date={event.date} location={event.location.shortName} />
        <div className="min-h-[150px] space-y-[19px] text-base font-semibold text-black">
          {event.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {/*
          TODO(registration): Figma opens the "Form" overlay (Registration modal) here.
          Until the backend has a registration endpoint this goes to the event's details page.
        */}
        <Link
          to={event.registrationUrl ?? detailsPath}
          className="mt-auto inline-flex h-[51px] w-[175px] items-center justify-center gap-2.5 rounded-[32px] bg-[#5a10a5] text-base font-semibold text-white transition-colors hover:bg-[#510e95]"
        >
          Register Now
          <img src={arrowIcon} alt="" aria-hidden="true" width={20} height={20} className="-rotate-90" />
        </Link>
      </div>
    </article>
  );
}
