/**
 * Types for the public Events pages (/events and /events/:slug).
 *
 * TODO(backend): the API's `ApiEvent` (app/types/api.types.ts) only has
 * name, dates, keywords and category. Everything else here (images, agenda,
 * speakers, gallery, ...) is static data in app/data/events/ for now.
 * When the backend adds these fields, map the API response to `IeeeEvent`
 * in one place (e.g. `toIeeeEvent(apiEvent)`) so the UI does not change.
 */

export interface EventLocation {
  /** Full name shown in the hero, e.g. "Nahda University". */
  name: string;
  /** Short name shown on cards, e.g. "Nahda Uni". */
  shortName: string;
  /** City shown in the info card, e.g. "Beni Suef". */
  city: string;
}

export interface AgendaItem {
  /** Display time, e.g. "09:30 AM". */
  time: string;
  title: string;
  description: string;
}

export interface Speaker {
  name: string;
  role: string;
  bio: string;
  photo: string;
  linkedinUrl?: string;
  email?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

/** Icons available for highlight cards (files in app/assets/icons/events/). */
export type HighlightIcon = "users" | "rocket" | "award" | "target";

export interface Highlight {
  icon: HighlightIcon;
  /** Big number, e.g. "250+". */
  value: string;
  label: string;
  description: string;
}

export interface EventQuote {
  text: string;
  source: string;
  image: string;
}

export interface Organization {
  name: string;
  /** Logo image. Without one, the card shows a placeholder icon. */
  logo?: string;
  /** Small caption under the name, e.g. "Silver Sponsor". */
  caption?: string;
}

export interface EventCallToAction {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface IeeeEvent {
  /** URL part: /events/<slug>. Lowercase, kebab-case, never change it once shared. */
  slug: string;
  name: string;
  /** Small line above the hero title, e.g. "Innovation starts here". */
  tagline?: string;
  /** Paragraphs on the event cards (Events page). */
  summary: string[];
  /** One sentence under the hero title (details page). */
  heroDescription: string;
  /** ISO date of the (first) day, e.g. "2026-12-05". Decides upcoming vs previous. */
  date: string;
  /** ISO date of the last day for multi-day events. Defaults to `date`. */
  endDate?: string;
  /** Display time range, e.g. "9:30 AM – 5:00 PM". */
  timeRange?: string;
  location: EventLocation;
  organizer: string;
  /** e.g. "Summit & Interactive Workshop". */
  type?: string;
  /** Card image on the Events page. */
  poster: string;
  /** Hero background on the details page. */
  coverImage: string;
  /** Registration link for upcoming events. */
  registrationUrl?: string;

  // Optional details-page sections: a section is hidden when its data is missing.
  about?: {
    paragraphs: string[];
    /** Highlighted note under the text, e.g. admission info. */
    note?: string;
  };
  agenda?: AgendaItem[];
  speakers?: Speaker[];
  gallery?: GalleryImage[];
  highlights?: Highlight[];
  quote?: EventQuote;
  sponsors?: Organization[];
  partners?: Organization[];
  callToAction?: EventCallToAction;
}

/** An event plus whether it has not happened yet (computed from today's date). */
export interface EventWithStatus extends IeeeEvent {
  isUpcoming: boolean;
}
