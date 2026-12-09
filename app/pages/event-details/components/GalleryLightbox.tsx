import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "~/features/events/events.types";

interface GalleryLightboxProps {
  images: GalleryImage[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

/**
 * Full-screen photo viewer (Figma: "Event Gallery" overlay).
 * Click the photo or use the arrows / ← → keys to move, Esc or ✕ to close.
 */
export default function GalleryLightbox({ images, index, onChange, onClose }: GalleryLightboxProps) {
  const image = images[index];
  const go = (step: 1 | -1) => onChange((index + step + images.length) % images.length);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((index + 1) % images.length);
      if (event.key === "ArrowLeft") onChange((index - 1 + images.length) % images.length);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [index, images.length, onChange, onClose]);

  const iconButton =
    "grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Event Gallery"
      className="fixed inset-0 z-[60] flex flex-col bg-[#24102f] px-4 py-6 sm:px-8"
    >
      <div className="flex items-center justify-between">
        <p className="text-2xl font-extrabold text-white sm:text-[32px]">Event Gallery</p>
        <button type="button" onClick={onClose} aria-label="Close gallery" className={iconButton}>
          <X className="size-5" />
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center gap-4 py-6">
        {images.length > 1 && (
          <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${iconButton} hidden sm:grid`}>
            <ChevronLeft className="size-5" />
          </button>
        )}
        <button type="button" onClick={() => go(1)} className="cursor-pointer" aria-label="Next image">
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[75vh] w-auto max-w-[min(1006px,100%)] rounded-lg object-contain"
          />
        </button>
        {images.length > 1 && (
          <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${iconButton} hidden sm:grid`}>
            <ChevronRight className="size-5" />
          </button>
        )}
      </div>

      <p className="text-center text-sm text-white/60">
        {index + 1} / {images.length}
      </p>
    </div>
  );
}
