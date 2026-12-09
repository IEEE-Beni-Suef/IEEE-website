import type { IeeeEvent } from "~/features/events/events.types";

import poster from "~/assets/images/events/venture-spark/poster.webp";
import cover from "~/assets/images/events/venture-spark/hero.webp";
import collaboration from "~/assets/images/events/venture-spark/gallery/collaboration.webp";
import speakerPresenting from "~/assets/images/events/venture-spark/gallery/speaker-presenting.webp";
import audience from "~/assets/images/events/venture-spark/gallery/audience.webp";
import workshop from "~/assets/images/events/venture-spark/gallery/workshop.webp";
import eslamElgwaily from "~/assets/images/events/venture-spark/speakers/eslam-elgwaily.webp";
import emadKattara from "~/assets/images/events/venture-spark/speakers/emad-kattara.webp";
import karimHemdan from "~/assets/images/events/venture-spark/speakers/karim-hemdan.webp";

/** Content copied from the Figma "IEEE Event Details" frame. */
export const ventureSpark: IeeeEvent = {
  slug: "venture-spark",
  name: "Venture Spark",
  tagline: "Innovation starts here",
  summary: [
    "Ever thought your idea could become a real business?",
    "Join VENTURE SPARK and explore the world of entrepreneurship, innovation, and endless opportunities. Turn your curiosity into ideas and your ideas into possibilities.",
  ],
  heroDescription:
    "Where ambitious minds, daring ideas, and industry leaders meet to shape the next wave of Egyptian innovation.",
  date: "2026-12-05",
  timeRange: "9:30 AM – 5:00 PM",
  location: { name: "Nahda University", shortName: "Nahda Uni", city: "Beni Suef" },
  organizer: "IEEE Beni Suef Student Branch",
  type: "Summit & Interactive Workshop",
  poster,
  coverImage: cover,
  // TODO(registration): add the registration link, or open the Figma "Form" overlay once the backend has an endpoint.
  registrationUrl: undefined,

  about: {
    paragraphs: [
      "Venture Spark is IEEE Beni Suef Student Branch’s signature entrepreneurship experience—a high-energy gathering built for students who want to transform curiosity into meaningful action.",
      "Across one immersive day, participants will meet founders, product leaders, and ecosystem builders who share practical lessons from the field. Through candid talks, a hands-on innovation lab, and a live pitching challenge, you’ll learn how strong teams identify problems worth solving and develop ideas people truly need.",
      "Whether you’re arriving with a startup concept or simply an appetite to create, Venture Spark offers the tools, connections, and confidence to make your first move.",
    ],
    note: "Free admission for all university students. Seats are limited and registration is required.",
  },

  agenda: [
    { time: "09:30 AM", title: "Check-in & Networking", description: "Meet fellow innovators over coffee and collect your event welcome kit." },
    { time: "10:15 AM", title: "Opening Keynote", description: "Turning promising ideas into resilient ventures in Egypt’s evolving ecosystem." },
    { time: "11:30 AM", title: "Founder Stories", description: "An honest conversation about first customers, setbacks, and finding product-market fit." },
    { time: "01:00 PM", title: "Innovation Lab", description: "A guided, hands-on workshop to shape a problem, validate it, and build a pitch." },
    { time: "03:30 PM", title: "Spark Pitch & Awards", description: "Finalists take the stage before a live jury, followed by awards and closing remarks." },
  ],

  // TODO(content): add each speaker's LinkedIn URL and email; their icons only show once a link exists.
  speakers: [
    {
      name: "ENG. Eslam Elgwaily",
      role: "Founder, Zalfol · Hand-is · Toshkar",
      bio: "Entrepreneur and TEDx speaker whose companies have served over 4 million customers.",
      photo: eslamElgwaily,
    },
    {
      name: "DR. Emad Kattara",
      role: "Banking & Digital Transformation Expert",
      bio: "FinTech expert with 28 years across major banks, a PhD in FinTech and an MBA",
      photo: emadKattara,
    },
    {
      name: "ENG. Karim Hemdan",
      role: "Co-Founder, VentureWeavers",
      bio: "VentureWeavers co-founder with 15+ years building, advising and investing in startups across MENA and Africa",
      photo: karimHemdan,
    },
  ],

  // Order matters: the first two are the big tiles, the last one is the wide tile.
  gallery: [
    { src: collaboration, alt: "Venture Spark participants collaborating around a table" },
    { src: speakerPresenting, alt: "Speaker presenting to event attendees" },
    { src: audience, alt: "Audience listening to a guest speaker" },
    { src: cover, alt: "Mentor supporting a student team" },
    { src: workshop, alt: "Startup workshop in progress" },
  ],

  highlights: [
    { icon: "users", value: "250+", label: "Young Innovators", description: "Students from universities across Upper Egypt." },
    { icon: "rocket", value: "20", label: "Ideas Pitched", description: "Fresh solutions tested with founders and mentors." },
    { icon: "award", value: "3", label: "Spark Awards", description: "Support for the day’s most promising concepts." },
    { icon: "target", value: "8", label: "Expert Mentors", description: "Practical guidance from technology and business leaders." },
  ],

  quote: {
    text: "“The best idea doesn’t always begin with a perfect plan. It begins when someone is brave enough to test the first version.”",
    source: "Venture Spark Manifesto",
    image: cover,
  },

  // TODO(content): Figma only has "Sponsor Logo / Placeholder" cards. Add the real sponsors with logos.
  // The partners below are read from the event poster; add their logo files.
  sponsors: [],
  partners: [
    { name: "IEEE Region 8 Entrepreneurship Committee", caption: "Partner" },
    { name: "Nahda University (NUB)", caption: "Host Partner" },
  ],

  callToAction: {
    eyebrow: "Seats are limited",
    title: "Ready to spark your next idea?",
    subtitle: "Reserve your place at Venture Spark today.",
  },
};
