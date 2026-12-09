import calendarIcon from "~/assets/icons/events/hero-calendar.svg";
import mapPinIcon from "~/assets/icons/events/hero-map-pin.svg";
import type { EventWithStatus } from "~/features/events/events.types";
import { formatEventDate } from "~/features/events/events.utils";
import RegisterButton from "../components/RegisterButton";

/** First word on the white line, the rest on the purple line ("Venture" / "Spark"). */
function splitTitle(name: string): [string, string] {
  const [first, ...rest] = name.split(" ");
  return [first, rest.join(" ")];
}

/** Figma: hero "Section" (image + gradients + text). */
export default function EventDetailsHero({ event }: { event: EventWithStatus }) {
  const [titleFirst, titleRest] = splitTitle(event.name);

  return (
    <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#25102e] lg:min-h-[680px]">
      <img
        src={event.coverImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(28,4,42,0.96)_0%,rgba(38,6,56,0.82)_42%,rgba(36,7,52,0.55)_57%,rgba(31,8,41,0.28)_72%,rgba(20,5,28,0.32)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-[#1e042cb3] to-[#1e042c00] to-50%" />

      <div className="w-full px-6 py-16 sm:px-10 lg:p-20">
        <div className="max-w-[576px]">
          <span className="inline-flex items-center gap-2 rounded-full border-[0.8px] border-[#c99af64d] bg-[#7026c573] px-4 py-2 backdrop-blur-[12px]">
            <span className="size-2 rounded-full bg-[#cfa5f5] shadow-[0px_0px_0px_5px_#cfa5f526]" />
            <span className="text-xs leading-4 font-extrabold tracking-[1.92px] text-white uppercase">
              {event.isUpcoming ? "Upcoming event" : "Past event"}
            </span>
          </span>

          {event.tagline && (
            <p className="mt-6 text-sm leading-5 font-bold tracking-[3.92px] text-[#d9b9f6] uppercase">
              {event.tagline}
            </p>
          )}

          <h1 className="pt-4 text-5xl leading-[0.96] font-black tracking-[-0.06em] break-words text-white sm:text-7xl lg:text-[88px]">
            <span className="block">{titleFirst}</span>
            {titleRest && <span className="block text-[#c596f0]">{titleRest}</span>}
          </h1>

          <p className="pt-7 text-lg leading-7 font-medium text-[#ffffffc7]">{event.heroDescription}</p>

          <div className="flex flex-wrap gap-x-7 gap-y-2 pt-7 text-sm leading-5 font-semibold text-[#ffffffd9]">
            <span className="flex items-center gap-2.5">
              <img src={calendarIcon} alt="" aria-hidden="true" width={19} height={19} />
              <time dateTime={event.date}>{formatEventDate(event.date)}</time>
            </span>
            <span className="flex items-center gap-2.5">
              <img src={mapPinIcon} alt="" aria-hidden="true" width={19} height={19} />
              {event.location.name}
            </span>
          </div>

          {event.isUpcoming && (
            <div className="pt-9">
              <RegisterButton variant="primary" registrationUrl={event.registrationUrl} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
