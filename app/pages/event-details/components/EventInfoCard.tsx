import calendarIcon from "~/assets/icons/events/info-calendar.svg";
import clockIcon from "~/assets/icons/events/info-clock.svg";
import mapPinIcon from "~/assets/icons/events/info-map-pin.svg";
import userIcon from "~/assets/icons/events/info-user.svg";
import sparklesIcon from "~/assets/icons/events/info-sparkles.svg";
import type { IeeeEvent } from "~/features/events/events.types";
import { formatEventDate } from "~/features/events/events.utils";

/** Figma: "Sidebar" — dark purple "Event Information" card. Rows without data are hidden. */
export default function EventInfoCard({ event }: { event: IeeeEvent }) {
  const rows = [
    { icon: calendarIcon, label: "Event Date", value: formatEventDate(event.date, "long") },
    { icon: clockIcon, label: "Event Time", value: event.timeRange },
    { icon: mapPinIcon, label: "Location", value: `${event.location.name}, ${event.location.city}` },
    { icon: userIcon, label: "Organizer", value: event.organizer },
    { icon: sparklesIcon, label: "Event Type", value: event.type },
  ].filter((row) => row.value);

  return (
    <aside className="relative self-start overflow-hidden rounded-[28px] bg-[#3b075b] p-7 shadow-[0px_24px_60px_0px_#3b075b2e] sm:p-9">
      <div aria-hidden="true" className="absolute -top-20 right-[-80px] size-56 rounded-full bg-[#8c41d34d] blur-[40px]" />
      <h3 className="relative text-xl leading-7 font-extrabold text-white">Event Information</h3>

      <dl className="relative pt-7">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start gap-4 border-b-[0.8px] border-[#ffffff1a] py-5 first:pt-1 last:border-b-0 last:pb-0"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#ffffff1a]">
              <img src={row.icon} alt="" aria-hidden="true" width={20} height={20} />
            </span>
            <div>
              <dt className="text-[11px] leading-[16.5px] font-bold tracking-[1.54px] text-[#ffffff80] uppercase">
                {row.label}
              </dt>
              <dd className="pt-1 text-sm leading-6 font-bold text-[#fffffff2]">{row.value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </aside>
  );
}
