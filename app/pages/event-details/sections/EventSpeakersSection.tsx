import type { Speaker } from "~/features/events/events.types";
import SectionHeading from "../components/SectionHeading";
import SpeakerCard from "../components/SpeakerCard";

/** Figma: "Speakers & Guests". */
export default function EventSpeakersSection({ speakers }: { speakers: Speaker[] }) {
  return (
    <section aria-labelledby="speakers-title" className="px-6 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        titleId="speakers-title"
        eyebrow="Meet the experts"
        title="Speakers & Guests"
        subtitle="Learn from leaders turning ambitious ideas into products, teams, and lasting impact."
      />
      <ul className="mx-auto grid max-w-[1216px] gap-6 pt-14 sm:grid-cols-2 lg:grid-cols-3">
        {speakers.map((speaker) => (
          <li key={speaker.name}>
            <SpeakerCard speaker={speaker} />
          </li>
        ))}
      </ul>
    </section>
  );
}
