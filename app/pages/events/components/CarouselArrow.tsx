import arrowIcon from "~/assets/icons/events/arrow-right-solid.svg";

interface CarouselArrowProps {
  direction: "previous" | "next";
  disabled: boolean;
  onClick: () => void;
}

/** Figma: "Component 20" (previous) and "Component 22" (next). */
export default function CarouselArrow({ direction, disabled, onClick }: CarouselArrowProps) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrevious ? "Previous events" : "Next events"}
      className={`flex cursor-pointer items-center rounded-[28px] p-2.5 drop-shadow-[0px_0px_8.75px_#5a10a5b3] transition-opacity disabled:cursor-default disabled:opacity-40 ${
        isPrevious ? "bg-[#e7eaef]" : "bg-[#efe7f6]"
      }`}
    >
      <img src={arrowIcon} alt="" aria-hidden="true" width={24} height={24} className={isPrevious ? "rotate-180" : ""} />
    </button>
  );
}
