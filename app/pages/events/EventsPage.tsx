import type { Route } from "./+types/EventsPage";
import Footer from "~/components/home/Footer";
import { SITE_NAME } from "~/constants/site";
import { events } from "~/data/events";
import { splitEventsByDate } from "~/features/events/events.utils";
import EventsHero from "./sections/EventsHero";
import UpcomingEventsSection from "./sections/UpcomingEventsSection";
import PreviousEventsSection from "./sections/PreviousEventsSection";

const UPCOMING_ID = "upcoming-events";
const PREVIOUS_ID = "previous-events";

export function meta(_: Route.MetaArgs) {
  return [
    { title: `Events - ${SITE_NAME}` },
    {
      name: "description",
      content: "Upcoming and previous events, workshops, and summits by IEEE Beni Suef Student Branch.",
    },
  ];
}

// TODO(backend): load from the API instead of app/data/events once it has the full event content.
export function loader() {
  return splitEventsByDate(events);
}

/** /events — Figma: "IEEE Event Page". */
export default function EventsPage({ loaderData }: Route.ComponentProps) {
  const { upcoming, previous } = loaderData;

  // Explore Events scrolls to Upcoming; when nothing is coming up, it goes straight to Previous.
  const exploreTargetId = upcoming.length > 0 ? UPCOMING_ID : PREVIOUS_ID;

  return (
    <main className="bg-[#f8f9ff]">
      <EventsHero exploreTargetId={exploreTargetId} />
      {upcoming.length > 0 && <UpcomingEventsSection id={UPCOMING_ID} events={upcoming} />}
      {previous.length > 0 && <PreviousEventsSection id={PREVIOUS_ID} events={previous} />}
      <Footer />
    </main>
  );
}
