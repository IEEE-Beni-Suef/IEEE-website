import linkedinIcon from "~/assets/icons/events/linkedin.svg";
import gmailIcon from "~/assets/icons/events/gmail.svg";
import type { Speaker } from "~/features/events/events.types";

/** Figma: speaker "Article" card. Social icons only show when the speaker has that link. */
export default function SpeakerCard({ speaker }: { speaker: Speaker }) {
  return (
    <article className="h-full overflow-hidden rounded-3xl border-[0.8px] border-[#ece5f1] bg-white shadow-[0px_12px_34px_0px_#33184112]">
      <div className="h-72 bg-[#eee8f2]">
        <img
          src={speaker.photo}
          alt={speaker.name}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top"
        />
      </div>

      <div className="p-6">
        <div className="flex items-end justify-between gap-4">
          <h3 className="text-xl leading-7 font-extrabold tracking-[-0.4px] text-[#25212b]">{speaker.name}</h3>
          <div className="flex shrink-0 items-center gap-[11px]">
            {speaker.linkedinUrl && (
              <a href={speaker.linkedinUrl} target="_blank" rel="noreferrer" aria-label={`${speaker.name} on LinkedIn`}>
                <img src={linkedinIcon} alt="" aria-hidden="true" width={26} height={26} />
              </a>
            )}
            {speaker.email && (
              <a href={`mailto:${speaker.email}`} aria-label={`Email ${speaker.name}`}>
                <img src={gmailIcon} alt="" aria-hidden="true" width={26} height={26} />
              </a>
            )}
          </div>
        </div>
        <p className="pt-1 text-xs leading-4 font-bold tracking-[1.2px] text-[#7026c5] uppercase">{speaker.role}</p>
        <p className="pt-4 text-sm leading-6 text-[#746d79]">{speaker.bio}</p>
      </div>
    </article>
  );
}
