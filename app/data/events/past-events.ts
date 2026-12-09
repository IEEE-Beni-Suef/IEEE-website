import type { IeeeEvent } from "~/features/events/events.types";

import timeImage from "~/assets/images/events/time.webp";
import rymImage from "~/assets/images/events/rym.webp";
import entrepreneurshipWeekImage from "~/assets/images/events/entrepreneurship-week.webp";

/*
 * Events that were already on the home page (app/components/home/Events.tsx).
 *
 * TODO(content): the real dates, times, locations, agenda, speakers and gallery
 * are not known yet. The dates below are PLACEHOLDERS so the events sort into
 * "Previous Events". Replace every field marked TODO before publishing.
 */

export const time: IeeeEvent = {
  slug: "time",
  name: "T.I.M.E",
  tagline: "Technology · Innovation · Management · Entrepreneurship",
  summary: [
    "T.I.M.E brings together Technology, Innovation, Management, and Entrepreneurship.",
    "Students explore emerging ideas, broaden their perspectives, and discover new possibilities at the intersection of technology and business.",
  ],
  heroDescription:
    "Explore emerging ideas at the intersection of technology and business.",
  date: "2026-04-18", // TODO(content): real date
  location: { name: "Creativa Hub", shortName: "Creativa Hub", city: "Beni Suef" },
  organizer: "IEEE Beni Suef Student Branch",
  poster: timeImage, // TODO(content): replace with the event poster
  coverImage: timeImage, // TODO(content): replace with a wide event photo
  about: {
    paragraphs: [
      "T.I.M.E is an event that brings together Technology, Innovation, Management, and Entrepreneurship, offering students an opportunity to explore emerging ideas, broaden their perspectives, and discover new possibilities at the intersection of technology and business.",
      "Venue: Creativa Hub, Beni Suef — Silicon Waha, Smart Village.",
    ],
  },
};

export const recodeYourMind: IeeeEvent = {
  slug: "recode-your-mind",
  name: "Recode Your Mind",
  tagline: "RYM",
  summary: [
    "An engaging event designed to encourage personal growth and inspire positive change.",
    "Challenge your mindset, unlock your potential, and build a more focused, growth-oriented approach to your journey.",
  ],
  heroDescription:
    "Interactive sessions and discussions that reshape perspectives and inspire positive change.",
  date: "2026-02-21", // TODO(content): real date
  location: { name: "Beni Suef University", shortName: "BSU", city: "Beni Suef" }, // TODO(content): real venue
  organizer: "IEEE Beni Suef Student Branch",
  poster: rymImage,
  coverImage: rymImage,
  about: {
    paragraphs: [
      "Recode Your Mind (RYM) is an engaging event designed to encourage personal growth, reshape perspectives, and inspire positive change.",
      "Through interactive sessions and thought-provoking discussions, participants are encouraged to challenge their mindsets, unlock their potential, and develop a more focused and growth-oriented approach to their personal and academic journeys.",
    ],
  },
};

export const entrepreneurshipWeek: IeeeEvent = {
  slug: "ieee-entrepreneurship-week",
  name: "IEEE Entrepreneurship Week",
  tagline: "IEEE Entrepreneurship",
  summary: [
    "Our branch took part in IEEE Entrepreneurship Week.",
    "An opportunity to explore entrepreneurship, exchange ideas, and connect with fellow IEEE members.",
  ],
  heroDescription:
    "Exploring entrepreneurship, exchanging ideas, and connecting with fellow IEEE members.",
  date: "2025-11-10", // TODO(content): real date
  location: { name: "Beni Suef University", shortName: "BSU", city: "Beni Suef" }, // TODO(content): real venue
  organizer: "IEEE Beni Suef Student Branch",
  // TODO(content): this image is only 206×206 px, so it looks soft on cards. Add a bigger photo.
  poster: entrepreneurshipWeekImage,
  coverImage: entrepreneurshipWeekImage,
  about: {
    paragraphs: [
      "IEEE Beni Suef Student Branch participated in IEEE Entrepreneurship Week, an opportunity to explore entrepreneurship, exchange ideas, and connect with fellow IEEE members.",
      "The experience encouraged learning, collaboration, and exposure to new perspectives on innovation and entrepreneurial thinking.",
    ],
  },
};
