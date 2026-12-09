import { data } from "react-router";
import type { Route } from "./+types/EventDetailsPage";
import Footer from "~/components/home/Footer";
import { SITE_NAME, SITE_URL } from "~/constants/site";
import { events, getEventBySlug } from "~/data/events";
import { splitEventsByDate, withStatus } from "~/features/events/events.utils";
import Breadcrumb from "./components/Breadcrumb";
import EventDetailsHero from "./sections/EventDetailsHero";
import AboutEventSection from "./sections/AboutEventSection";
import EventAgendaSection from "./sections/EventAgendaSection";
import EventSpeakersSection from "./sections/EventSpeakersSection";
import EventGallerySection from "./sections/EventGallerySection";
import EventHighlightsSection from "./sections/EventHighlightsSection";
import EventPartnersSection from "./sections/EventPartnersSection";
import MoreEventsSection from "./sections/MoreEventsSection";
import EventCtaSection from "./sections/EventCtaSection";

const MORE_EVENTS_COUNT = 3;

// TODO(backend): load from the API (eventsApi.getById) once it has the full event content.
export function loader({ params }: Route.LoaderArgs) {
  const event = getEventBySlug(params.slug);
  if (!event) {
    throw data("Event not found", { status: 404 });
  }

  // "Explore More Events": upcoming ones first, then the most recent previous ones.
  const { upcoming, previous } = splitEventsByDate(events.filter((e) => e.slug !== event.slug));
  const moreEvents = [...upcoming, ...previous].slice(0, MORE_EVENTS_COUNT);

  return { event: withStatus(event), moreEvents };
}

export function meta({ data: loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: `Event not found - ${SITE_NAME}` }];
  const { event } = loaderData;
  const title = `${event.name} - ${SITE_NAME}`;
  const image = `${SITE_URL}${event.coverImage}`;
  return [
    { title },
    { name: "description", content: event.heroDescription },
    { property: "og:title", content: title },
    { property: "og:description", content: event.heroDescription },
    { property: "og:image", content: image },
    { name: "twitter:image", content: image },
  ];
}

/** /events/:slug — Figma: "IEEE Event Details". Sections without data are skipped. */
export default function EventDetailsPage({ loaderData }: Route.ComponentProps) {
  const { event, moreEvents } = loaderData;

  return (
    <main className="bg-white">
      {/* TODO(navbar): Figma's navbar is a solid purple bar. Remove this band when the navbar is redesigned. */}
      <div aria-hidden="true" className="h-24 bg-[#440c7c]" />
      <Breadcrumb current={event.name} />
      <EventDetailsHero event={event} />
      {event.about && <AboutEventSection event={event} about={event.about} />}
      {event.agenda && event.agenda.length > 0 && <EventAgendaSection agenda={event.agenda} />}
      {event.speakers && event.speakers.length > 0 && <EventSpeakersSection speakers={event.speakers} />}
      {event.gallery && event.gallery.length > 0 && <EventGallerySection images={event.gallery} />}
      {((event.highlights && event.highlights.length > 0) || event.quote) && (
        <EventHighlightsSection highlights={event.highlights ?? []} quote={event.quote} />
      )}
      {((event.sponsors && event.sponsors.length > 0) || (event.partners && event.partners.length > 0)) && (
        <EventPartnersSection sponsors={event.sponsors ?? []} partners={event.partners ?? []} />
      )}
      {moreEvents.length > 0 && <MoreEventsSection events={moreEvents} />}
      {event.isUpcoming && event.callToAction && (
        <EventCtaSection callToAction={event.callToAction} registrationUrl={event.registrationUrl} />
      )}
      <Footer />
    </main>
  );
}
