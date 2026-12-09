import awardIcon from "~/assets/icons/events/sponsors-award.svg";
import handshakeIcon from "~/assets/icons/events/partners-handshake.svg";
import type { Organization } from "~/features/events/events.types";
import SectionHeading from "../components/SectionHeading";
import OrganizationCard from "../components/OrganizationCard";

interface EventPartnersSectionProps {
  sponsors: Organization[];
  partners: Organization[];
}

function OrganizationGroup({ icon, title, items }: { icon: string; title: string; items: Organization[] }) {
  if (items.length === 0) return null;

  return (
    <div className="pt-12">
      <div className="flex items-center gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#ebddfa]">
          <img src={icon} alt="" aria-hidden="true" width={17} height={17} />
        </span>
        <h3 className="text-xs leading-4 font-extrabold tracking-[1.92px] text-[#3b075b] uppercase">{title}</h3>
        <span aria-hidden="true" className="h-px flex-1 bg-[#e1d5e9]" />
      </div>
      <ul className="grid grid-cols-2 gap-4 pt-5 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.name}>
            <OrganizationCard organization={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Figma: "Our Sponsors & Partners". A group is hidden when it has no entries. */
export default function EventPartnersSection({ sponsors, partners }: EventPartnersSectionProps) {
  return (
    <section aria-labelledby="partners-title" className="relative bg-[#f8f6fc] px-6 py-20 sm:px-8 lg:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 mx-auto h-px max-w-[1280px] bg-linear-to-r from-[#dccbe900] via-[#dccbe9] to-[#dccbe900]"
      />
      <SectionHeading
        titleId="partners-title"
        eyebrow="Supported by"
        title="Our Sponsors & Partners"
        subtitle="We are grateful to our sponsors and partners for their valuable support and contribution to making this event successful."
      />
      <div className="mx-auto max-w-[1216px] pt-2">
        <OrganizationGroup icon={awardIcon} title="Our Sponsors" items={sponsors} />
        <OrganizationGroup icon={handshakeIcon} title="Partners & Supporting Organizations" items={partners} />
      </div>
    </section>
  );
}
