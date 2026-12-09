import { useState } from "react";
import type { GalleryImage } from "~/features/events/events.types";
import GalleryLightbox from "../components/GalleryLightbox";

/**
 * Tile sizes, repeated every 5 images (Figma layout):
 * two big 2×2 tiles, then two small tiles and one wide tile.
 */
const TILE_CLASSES = [
  "col-span-2 row-span-2",
  "col-span-2 row-span-2",
  "col-span-1",
  "col-span-1",
  "col-span-2",
];

/** Figma: dark "Event Gallery" section. Clicking a photo opens the lightbox (Figma "Event Gallery" overlay). */
export default function EventGallerySection({ images }: { images: GalleryImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section aria-labelledby="gallery-title" className="bg-[#24102f] px-6 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs leading-4 font-extrabold tracking-[2.64px] text-[#c99af6] uppercase">
              Inside the experience
            </p>
            <h2
              id="gallery-title"
              className="pt-3 text-[28px] leading-10 font-extrabold tracking-[-1.44px] text-white sm:text-4xl"
            >
              Event Gallery
            </h2>
          </div>
          <p className="max-w-[448px] text-sm leading-6 text-[#ffffff99]">
            A glimpse into the collaboration, conversations, and ideas that make our events memorable.
          </p>
        </div>

        <ul className="grid auto-rows-[140px] grid-cols-2 gap-3 pt-14 sm:auto-rows-[200px] md:grid-cols-4 md:gap-4 lg:auto-rows-[260px]">
          {images.map((image, index) => (
            <li key={image.src + index} className={TILE_CLASSES[index % TILE_CLASSES.length]}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Open image ${index + 1}: ${image.alt}`}
                className="group block size-full cursor-zoom-in overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c99af6]"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {openIndex !== null && (
        <GalleryLightbox
          images={images}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}
