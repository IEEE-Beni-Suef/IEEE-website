import calendarIcon from "~/assets/icons/events/calendar-solid.svg";
import mapPinIcon from "~/assets/icons/events/map-pin-solid.svg";
import { formatEventDate } from "~/features/events/events.utils";

interface EventMetaProps {
  date: string;
  location: string;
}

/** Date + location row shared by the upcoming and previous event cards. */
export default function EventMeta({ date, location }: EventMetaProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-10 gap-y-2 text-base text-black uppercase sm:gap-x-[107px]">
      <span className="flex items-center gap-[9px]">
        <img src={calendarIcon} alt="" aria-hidden="true" width={22} height={22} />
        <time dateTime={date}>{formatEventDate(date)}</time>
      </span>
      <span className="flex items-center gap-1">
        <img src={mapPinIcon} alt="" aria-hidden="true" width={22} height={22} />
        {location}
      </span>
    </div>
  );
}
