import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { OrganizationItem, OrganizationPhoto } from '../data/portfolioData';
import { formatProjectIndex } from '../utils/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

interface OrgPhotoLightboxProps {
  item: OrganizationItem | null;
  initialIndex?: number;
  onClose: () => void;
}

function getCropClass(variant: OrganizationPhoto['variant']): string {
  if (variant === 'pramuka') return 'org-crop-pramuka';
  if (variant === 'raimuna') return 'org-crop-raimuna';
  return 'org-crop-osis';
}

export function OrgPhotoLightbox({
  item,
  initialIndex = 0,
  onClose,
}: OrgPhotoLightboxProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const photos = item?.photos ?? [];
  const hasMultiple = photos.length > 1;

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [item, initialIndex]);

  useEffect(() => {
    if (!item || photos.length === 0) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (hasMultiple && e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
      } else if (hasMultiple && e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, photos.length, hasMultiple, onClose]);

  if (!item || photos.length === 0) return null;

  const safeIndex = activeIndex % photos.length;
  const current = photos[safeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030705]/90 p-4 backdrop-blur-md md:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="org-lightbox-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-panel relative w-full max-w-4xl overflow-hidden rounded-2xl border border-emerald-500/30 bg-[#07100c] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup foto dokumentasi"
          className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/30 bg-[#050a08]/90 text-zinc-200 backdrop-blur-sm transition-colors hover:border-emerald-400/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative aspect-video w-full overflow-hidden bg-[#040806]">
          <ImageWithFallback
            src={current.url}
            alt={current.alt}
            title={current.caption}
            className={`absolute max-w-none h-auto select-none ${getCropClass(
              current.variant,
            )}`}
          />

          {hasMultiple ? (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + photos.length) % photos.length,
                  )
                }
                aria-label="Foto sebelumnya"
                className="absolute top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-emerald-400/35 bg-[#050a08]/85 text-zinc-100 backdrop-blur-sm transition-colors hover:border-emerald-300/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % photos.length)
                }
                aria-label="Foto berikutnya"
                className="absolute top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-emerald-400/35 bg-[#050a08]/85 text-zinc-100 backdrop-blur-sm transition-colors hover:border-emerald-300/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-500/30 bg-[#050a08]/80 px-3 py-1.5 backdrop-blur-sm">
                {photos.map((photo, idx) => (
                  <button
                    key={photo.url}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Tampilkan foto ${idx + 1}: ${photo.caption}`}
                    className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                      idx === safeIndex
                        ? 'w-6 bg-emerald-400'
                        : 'w-1.5 bg-zinc-400/60 hover:bg-emerald-300'
                    }`}
                  />
                ))}
              </div>
            </>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 border-t border-emerald-500/15 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:px-6">
          <div className="min-w-0">
            <p className="font-mono text-xs text-emerald-400 tabular-nums">
              {formatProjectIndex(item.index)}
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              {item.period}
              {hasMultiple ? (
                <>
                  <span aria-hidden="true" className="mx-2 text-zinc-600">
                    ·
                  </span>
                  <span className="text-zinc-400">
                    {safeIndex + 1}/{photos.length}
                  </span>
                </>
              ) : null}
            </p>
            <h3
              id="org-lightbox-title"
              className="mt-0.5 font-display text-lg font-bold text-zinc-50 md:text-xl"
            >
              {item.role} — {item.organization}
            </h3>
          </div>
          <p className="font-mono text-xs leading-relaxed text-zinc-400 sm:max-w-[230px] sm:shrink-0 sm:text-right">
            {current.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
