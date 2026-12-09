import usersIcon from "~/assets/icons/events/highlight-users.svg";
import rocketIcon from "~/assets/icons/events/highlight-rocket.svg";
import awardIcon from "~/assets/icons/events/highlight-award.svg";
import targetIcon from "~/assets/icons/events/highlight-target.svg";
import quoteIcon from "~/assets/icons/events/quote.svg";
import type { EventQuote, Highlight, HighlightIcon } from "~/features/events/events.types";
import SectionHeading from "../components/SectionHeading";

const HIGHLIGHT_ICONS: Record<HighlightIcon, string> = {
  users: usersIcon,
  rocket: rocketIcon,
  award: awardIcon,
  target: targetIcon,
};

interface EventHighlightsSectionProps {
  highlights: Highlight[];
  quote?: EventQuote;
}

/** Figma: "Event Highlights" stat cards + purple quote banner. */
export default function EventHighlightsSection({ highlights, quote }: EventHighlightsSectionProps) {
  return (
    <section aria-labelledby="highlights-title" className="px-6 py-20 sm:px-8 lg:py-28">
      <SectionHeading titleId="highlights-title" eyebrow="What to expect" title="Event Highlights" />

      <div className="mx-auto max-w-[1216px] pt-14">
        {highlights.length > 0 && (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <li key={item.label} className="rounded-[22px] border-[0.8px] border-[#eae2ef] bg-[#f8f6fc] p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#eaddf5]">
                  <img src={HIGHLIGHT_ICONS[item.icon]} alt="" aria-hidden="true" width={23} height={23} />
                </span>
                <p className="pt-8 text-4xl leading-10 font-black tracking-[-1.8px] text-[#3b075b]">{item.value}</p>
                <h3 className="pt-1 text-sm leading-5 font-extrabold text-[#25212b]">{item.label}</h3>
                <p className="pt-3 text-xs leading-5 text-[#746d79]">{item.description}</p>
              </li>
            ))}
          </ul>
        )}

        {quote && (
          <figure className="mt-6 grid overflow-hidden rounded-[26px] bg-[#7026c5] md:grid-cols-[minmax(0,425px)_1fr]">
            <div className="relative min-h-[224px]">
              <img
                src={quote.image}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[#3b075b40]" />
            </div>
            <div className="relative p-8 sm:p-12">
              <img
                src={quoteIcon}
                alt=""
                aria-hidden="true"
                width={64}
                height={64}
                className="absolute top-8 right-8 hidden sm:block"
              />
              <blockquote className="relative max-w-[694px] sm:pr-16 text-xl leading-9 font-bold tracking-[-0.48px] text-white sm:text-2xl">
                {quote.text}
              </blockquote>
              <figcaption className="pt-5 text-xs leading-4 font-bold tracking-[1.68px] text-[#ffffffa6] uppercase">
                {quote.source}
              </figcaption>
            </div>
          </figure>
        )}
      </div>
    </section>
  );
}
