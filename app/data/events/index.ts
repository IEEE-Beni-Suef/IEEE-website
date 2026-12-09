import type { IeeeEvent } from "~/features/events/events.types";
import { ventureSpark } from "./venture-spark";
import { entrepreneurshipWeek, recodeYourMind, time } from "./past-events";

/**
 * All public events. Order does not matter: pages sort them by date and
 * put each one under Upcoming or Previous automatically.
 *
 * To add an event: create a file next to this one (copy venture-spark.ts),
 * put its images in app/assets/images/events/<slug>/, and add it here.
 *
 * TODO(backend): replace with `eventsApi.getAll()` once the API returns
 * the full event content (see app/features/events/events.types.ts).
 */
export const events: IeeeEvent[] = [ventureSpark, time, recodeYourMind, entrepreneurshipWeek];

export function getEventBySlug(slug: string): IeeeEvent | undefined {
  return events.find((event) => event.slug === slug);
}
