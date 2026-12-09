interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** id for aria-labelledby on the parent section. */
  titleId?: string;
}

/**
 * Centered heading used by most details-page sections:
 * small purple eyebrow, big title, optional grey subtitle.
 *
 * TODO(structure): move to components/ui/ once a second page uses it.
 */
export default function SectionHeading({ eyebrow, title, subtitle, titleId }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-[672px] text-center">
      <p className="text-xs leading-4 font-extrabold tracking-[2.64px] text-[#7026c5] uppercase">{eyebrow}</p>
      <h2
        id={titleId}
        className="pt-3 text-[28px] leading-10 font-extrabold tracking-[-1.26px] text-[#25212b] sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle && <p className="pt-4 text-[15px] leading-7 text-[#6b6472]">{subtitle}</p>}
    </div>
  );
}
