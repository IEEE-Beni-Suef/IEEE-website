import ticketIcon from "~/assets/icons/events/ticket.svg";
import type { IeeeEvent } from "~/features/events/events.types";
import EventInfoCard from "../components/EventInfoCard";

interface AboutEventSectionProps {
  event: IeeeEvent;
  about: NonNullable<IeeeEvent["about"]>;
}

/** Figma: "About This Event" text + "Event Information" sidebar. */
export default function AboutEventSection({ event, about }: AboutEventSectionProps) {
  return (
    <section aria-labelledby="about-event-title" className="px-6 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1216px] gap-12 lg:grid-cols-[minmax(0,653px)_minmax(0,483px)] lg:gap-20">
        <div>
          <p className="text-xs leading-4 font-extrabold tracking-[2.64px] text-[#7026c5] uppercase">
            The experience
          </p>
          <h2
            id="about-event-title"
            className="pt-3 text-[28px] leading-10 font-extrabold tracking-[-1.44px] text-[#25212b] sm:text-4xl"
          >
            About This Event
          </h2>

          <div className="space-y-5 pt-7 text-[15px] leading-8 text-[#655e6b]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {about.note && (
            <div className="mt-8 flex items-center gap-4 rounded-2xl border-[0.8px] border-[#e9ddf4] bg-[#f8f6fc] p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#ebddfa]">
                <img src={ticketIcon} alt="" aria-hidden="true" width={21} height={21} />
              </span>
              <p className="text-sm leading-6 font-bold text-[#3b075b]">{about.note}</p>
            </div>
          )}
        </div>

        <EventInfoCard event={event} />
      </div>
    </section>
  );
}
