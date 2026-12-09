import type { AgendaItem } from "~/features/events/events.types";
import SectionHeading from "../components/SectionHeading";

/** "Session 01", "Session 02", ... */
const sessionLabel = (index: number) => `Session ${String(index + 1).padStart(2, "0")}`;

/** Figma: "Event Agenda" timeline (time on the left, dot on the line, card on the right). */
export default function EventAgendaSection({ agenda }: { agenda: AgendaItem[] }) {
  return (
    <section aria-labelledby="agenda-title" className="bg-[#f8f6fc] px-6 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1024px]">
        <SectionHeading
          titleId="agenda-title"
          eyebrow="Plan your day"
          title="Event Agenda"
          subtitle="A carefully curated day of stories, hands-on learning, and valuable new connections."
        />

        <ol className="space-y-5 pt-14">
          {agenda.map((item, index) => (
            <li key={item.time + item.title} className="relative md:grid md:grid-cols-[155px_1fr] md:gap-x-16">
              {/* Timeline: line to the next dot (desktop only) + the dot itself. */}
              <span
                aria-hidden="true"
                className={`absolute top-8 left-[190px] hidden w-px bg-[#d9c3ea] md:block ${
                  index === agenda.length - 1 ? "bottom-0" : "-bottom-[52px]"
                }`}
              />
              <span
                aria-hidden="true"
                className="absolute top-6 left-[182px] z-10 hidden size-4 rounded-full border-4 border-[#f8f6fc] bg-[#7026c5] shadow-[0px_0px_0px_1px_#b98be0] md:block"
              />

              <p className="pb-2 text-xs leading-4 font-extrabold tracking-[0.96px] text-[#7026c5] md:pt-6 md:pb-0 md:text-right">
                {item.time}
              </p>
              <div className="rounded-2xl border-[0.8px] border-[#ebe4f0] bg-white p-6 drop-shadow-[0px_10px_15px_#3d204f0d] sm:p-7">
                <p className="text-[11px] leading-[16.5px] font-extrabold tracking-[1.65px] text-[#9e7bb6] uppercase">
                  {sessionLabel(index)}
                </p>
                <h3 className="text-lg leading-7 font-extrabold text-[#25212b]">{item.title}</h3>
                <p className="pt-2 text-sm leading-6 text-[#746d79]">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
