import { Link } from "react-router";
import chevronIcon from "~/assets/icons/events/chevron-right.svg";

const Chevron = () => <img src={chevronIcon} alt="" aria-hidden="true" width={14} height={14} />;

/** Figma: breadcrumb "Container" above the hero (Home › Events › <event>). */
export default function Breadcrumb({ current }: { current: string }) {
  const linkClass = "text-[#817888] transition-colors hover:text-[#3b075b]";

  return (
    <nav aria-label="Breadcrumb" className="bg-[#f8f6fc] px-8 py-4">
      <ol className="flex flex-wrap items-center gap-2 text-xs leading-4 font-semibold">
        <li>
          <Link to="/" className={linkClass}>
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <Chevron />
        </li>
        <li>
          <Link to="/events" className={linkClass}>
            Events
          </Link>
        </li>
        <li aria-hidden="true">
          <Chevron />
        </li>
        <li aria-current="page" className="text-[#3b075b]">
          {current}
        </li>
      </ol>
    </nav>
  );
}
