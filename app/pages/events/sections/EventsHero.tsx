import { useEffect, useState } from "react";
import heroImage1 from "~/assets/images/events/page/hero-1.webp";
import heroImage2 from "~/assets/images/events/page/hero-2.webp";

// TODO(content): swap or add photos here; the hero cross-fades between them.
const HERO_IMAGES = [
  // Zoomed in like the Figma crop, which hides the logo strip at the bottom of this photo.
  { src: heroImage1, width: 1280, height: 960, className: "origin-top scale-[1.4]" },
  { src: heroImage2, width: 1920, height: 1113, className: "" },
];
const SLIDE_INTERVAL_MS = 5000;

interface EventsHeroProps {
  /** Section that "Explore Events" scrolls to. */
  exploreTargetId: string;
}

/** Figma: "Event cards" background + "Frame 120" text. */
export default function EventsHero({ exploreTargetId }: EventsHeroProps) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setActiveImage((i) => (i + 1) % HERO_IMAGES.length),
      SLIDE_INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, []);

  const scrollToEvents = () => {
    document.getElementById(exploreTargetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    // id="hero": the Navbar turns solid once this section scrolls out of view.
    <section
      id="hero"
      className="relative isolate flex min-h-[640px] items-center overflow-hidden pt-24 md:min-h-[800px] lg:min-h-[1048px]"
    >
      {HERO_IMAGES.map((image, index) => (
        <img
          key={image.src}
          src={image.src}
          alt=""
          aria-hidden="true"
          width={image.width}
          height={image.height}
          fetchPriority={index === 0 ? "high" : undefined}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-1000 ${image.className} ${
            index === activeImage ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#00000085]" />
      {/* TODO(navbar): Figma's navbar is a solid purple bar. Remove this band when the navbar is redesigned. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-[#440c7c]" />

      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 md:px-[84px]">
        <h1 className="max-w-[882px] text-[32px] leading-tight font-bold text-white sm:text-[40px] lg:ml-[33px] lg:text-[49px] lg:leading-normal">
          Shaping the <span className="text-[#4460ef]">Future</span> of Technology with IEEE Beni Suef
        </h1>
        <p className="mt-6 max-w-[779px] text-lg font-semibold text-white sm:text-xl lg:mt-9 lg:ml-[84px] lg:text-2xl">
          IEEE Beni Suef Student Branch empowers students to explore technology, develop their skills,
          and connect with a community passionate about innovation and engineering.
        </p>
        <button
          type="button"
          onClick={scrollToEvents}
          className="mt-10 inline-flex h-14 cursor-pointer items-center justify-center rounded-lg bg-[#5a10a5] px-8 text-xl font-bold text-[#efe7f6] transition-colors hover:bg-[#510e95] hover:text-[#e6dbf2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:mt-[50px] lg:ml-[111px] lg:h-20 lg:w-[297px] lg:px-0 lg:text-[33px]"
        >
          Explore Events
        </button>
      </div>
    </section>
  );
}
