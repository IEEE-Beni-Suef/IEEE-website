import arrowWhiteIcon from "~/assets/icons/events/arrow-up-right-white.svg";
import arrowDarkIcon from "~/assets/icons/events/arrow-up-right-dark.svg";

interface RegisterButtonProps {
  registrationUrl?: string;
  /** "primary": purple button in the hero. "light": white button in the bottom CTA. */
  variant: "primary" | "light";
}

const VARIANTS = {
  primary: {
    className: "bg-[#7026c5] text-white drop-shadow-[0px_12px_17.5px_#7026c561] hover:bg-[#5e1ea8]",
    icon: arrowWhiteIcon,
  },
  light: {
    className: "bg-white text-[#3b075b] hover:bg-[#f1e8f8]",
    icon: arrowDarkIcon,
  },
};

/** "Register Now" button (Figma: hero "Link" and CTA "Link"). */
export default function RegisterButton({ registrationUrl, variant }: RegisterButtonProps) {
  const { className, icon } = VARIANTS[variant];
  const classes = `inline-flex h-[52px] cursor-pointer items-center gap-2.5 rounded-xl px-7 text-sm leading-5 font-extrabold transition-colors ${className}`;
  const content = (
    <>
      Register Now
      <img src={icon} alt="" aria-hidden="true" width={18} height={18} />
    </>
  );

  if (registrationUrl) {
    return (
      <a href={registrationUrl} target="_blank" rel="noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  // TODO(registration): open the Registration form (Figma "Form" overlay) once the backend has an endpoint.
  return (
    <button type="button" className={classes}>
      {content}
    </button>
  );
}
