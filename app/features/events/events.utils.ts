import type { EventWithStatus, IeeeEvent } from "./events.types";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Parses "YYYY-MM-DD" as a UTC date, so server and browser agree. */
function parseIsoDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

/** An event stays "upcoming" until its last day is over. */
export function isUpcomingEvent(event: IeeeEvent, now: Date = new Date()): boolean {
  const lastDay = parseIsoDate(event.endDate ?? event.date);
  return lastDay.getTime() + DAY_MS > now.getTime();
}

export function withStatus(event: IeeeEvent, now: Date = new Date()): EventWithStatus {
  return { ...event, isUpcoming: isUpcomingEvent(event, now) };
}

/**
 * Splits events into upcoming (soonest first) and previous (most recent first).
 */
export function splitEventsByDate(events: IeeeEvent[], now: Date = new Date()) {
  const byDate = (a: IeeeEvent, b: IeeeEvent) =>
    parseIsoDate(a.date).getTime() - parseIsoDate(b.date).getTime();

  const upcoming = events.filter((e) => isUpcomingEvent(e, now)).sort(byDate);
  const previous = events
    .filter((e) => !isUpcomingEvent(e, now))
    .sort((a, b) => byDate(b, a));

  return { upcoming, previous };
}

type DateStyle = "short" | "long";

/**
 * - "short": "5 Dec 2026"            (cards, hero)
 * - "long":  "Saturday, 5 Dec 2026"  (event information card)
 * Uppercase is applied with CSS where the design needs it.
 */
export function formatEventDate(iso: string, style: DateStyle = "short"): string {
  const date = parseIsoDate(iso);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(date);

  const short = `${part({ day: "numeric" })} ${part({ month: "short" })} ${part({ year: "numeric" })}`;
  return style === "long" ? `${part({ weekday: "long" })}, ${short}` : short;
}
