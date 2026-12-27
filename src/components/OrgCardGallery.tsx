import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { OrganizationPhoto } from '../data/portfolioData';
import { ImageWithFallback } from './ImageWithFallback';

interface OrgCardGalleryProps {
  role: string;
  photos: OrganizationPhoto[];
  onOpenLightbox: (index: number) => void;
}

function getCropClass(variant: OrganizationPhoto['variant']): string {
  if (variant === 'pramuka') return 'org-crop-pramuka';
  if (variant === 'raimuna') return 'org-crop-raimuna';
  return 'org-crop-osis';
}

export function OrgCardGallery({
  role,
  photos,
  onOpenLightbox,
}: OrgCardGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (photos.length === 0) return null;

  const hasMultiple = photos.length > 1;
  const safeIndex = activeIndex % photos.length;
  const current = photos[safeIndex];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  const handleDot = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    setActiveIndex(idx);
  };

  return (
    <div className="group relative mb-5 aspect-video w-full overflow-hidden rounded-xl border border-emerald-500/25 bg-[#040806] transition-colors hover:border-emerald-400/60">
      <button
        type="button"
        onClick={() => onOpenLightbox(safeIndex)}
        aria-label={`Perbesar dokumentasi foto ${role}${
          hasMultiple ? ` (${safeIndex + 1} dari ${photos.length})` : ''
        }`}
        className="relative block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
      >
        <div className="relative h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.035]">
          {photos.map((photo, idx) => (
            <div
              key={photo.url}
              className={`absolute inset-0 transition-opacity duration-300 ${
                idx === safeIndex
                  ? 'opacity-100'
                  : 'pointer-events-none opacity-0'
              }`}
              aria-hidden={idx !== safeIndex}
            >
              <ImageWithFallback
                src={photo.url}
                alt={photo.alt}
                title={current.caption}
                className={`org-photo-img select-none ${getCropClass(
                  photo.variant,
                )}`}
              />
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="org-photo-scrim pointer-events-none absolute inset-0"
        />
      </button>

      {hasMultiple ? (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Foto sebelumnya untuk ${role}`}
            className="absolute top-1/2 left-2 z-10 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg border border-emerald-400/35 bg-[#050a08]/78 text-emerald-200 backdrop-blur-sm transition-colors hover:border-emerald-300/80 hover:bg-[#050a08]/95 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:left-2.5 sm:h-8 sm:w-8"
          >
            <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Foto berikutnya untuk ${role}`}
            className="absolute top-1/2 right-2 z-10 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg border border-emerald-400/35 bg-[#050a08]/78 text-emerald-200 backdrop-blur-sm transition-colors hover:border-emerald-300/80 hover:bg-[#050a08]/95 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:right-2.5 sm:h-8 sm:w-8"
          >
            <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>

          <div
            role="tablist"
            aria-label={`Pilih foto dokumentasi ${role}`}
            className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-emerald-500/25 bg-[#050a08]/75 px-2 py-1 backdrop-blur-sm sm:bottom-2.5 sm:px-2.5 sm:py-1.5"
          >
            {photos.map((photo, idx) => (
              <button
                key={photo.url}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                aria-label={`Tampilkan foto ${idx + 1}: ${photo.caption}`}
                onClick={(e) => handleDot(e, idx)}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                  idx === safeIndex
                    ? 'w-5 bg-emerald-400'
                    : 'w-1.5 bg-zinc-400/60 hover:bg-emerald-300/80'
                }`}
              />
            ))}
          </div>
        </>
      ) : null}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-400/35 bg-[#050a08]/78 text-emerald-300 opacity-80 backdrop-blur-sm transition-all duration-300 group-hover:border-emerald-300/75 group-hover:text-white group-hover:opacity-100 sm:right-2.5 sm:bottom-2.5 sm:h-8 sm:w-8"
      >
        <Maximize2 className="h-3.5 w-3.5" />
      </span>
    </div>
  );
}
