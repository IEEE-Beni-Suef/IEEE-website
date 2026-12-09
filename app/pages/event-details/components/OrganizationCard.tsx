import placeholderIcon from "~/assets/icons/events/logo-placeholder.svg";
import type { Organization } from "~/features/events/events.types";

/** Figma: sponsor / partner "Article" card. Shows the logo, or a placeholder icon until a logo is added. */
export default function OrganizationCard({ organization }: { organization: Organization }) {
  return (
    <article className="flex h-full min-h-40 flex-col items-center justify-center rounded-[22px] border-[0.8px] border-[#e8dfed] bg-white px-6 py-6 text-center drop-shadow-[0px_10px_15px_#3b075b0d]">
      {organization.logo ? (
        <img
          src={organization.logo}
          alt={organization.name}
          loading="lazy"
          decoding="async"
          className="h-14 w-auto max-w-full object-contain"
        />
      ) : (
        <span className="grid size-14 place-items-center rounded-2xl bg-[#f1e8f8]">
          <img src={placeholderIcon} alt="" aria-hidden="true" width={25} height={25} />
        </span>
      )}
      <p className="pt-4 text-xs leading-4 font-extrabold text-[#3b075b]">{organization.name}</p>
      {organization.caption && (
        <p className="pt-1 text-[10px] leading-[15px] font-semibold tracking-[1.2px] text-[#a69dac] uppercase">
          {organization.caption}
        </p>
      )}
    </article>
  );
}
