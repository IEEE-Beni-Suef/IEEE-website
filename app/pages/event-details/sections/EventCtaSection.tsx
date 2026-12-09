import type { EventCallToAction } from "~/features/events/events.types";
import RegisterButton from "../components/RegisterButton";

interface EventCtaSectionProps {
  callToAction: EventCallToAction;
  registrationUrl?: string;
}

/** Figma: bottom "Ready to spark your next idea?" banner. Only rendered for upcoming events. */
export default function EventCtaSection({ callToAction, registrationUrl }: EventCtaSectionProps) {
  return (
    <section className="px-6 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-6 rounded-[28px] bg-[#3b075b] p-8 shadow-[0px_25px_60px_0px_#3b075b2e] sm:p-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs leading-4 font-extrabold tracking-[2.4px] text-[#c99af6] uppercase">
            {callToAction.eyebrow}
          </p>
          <h2 className="pt-3 text-2xl leading-9 font-extrabold tracking-[-1.2px] text-white sm:text-3xl">
            {callToAction.title}
          </h2>
          <p className="pt-3 text-sm leading-5 text-[#ffffffa6]">{callToAction.subtitle}</p>
        </div>
        <RegisterButton variant="light" registrationUrl={registrationUrl} />
      </div>
    </section>
  );
}
