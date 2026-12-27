import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolioData';
import { formatProjectIndex } from '../utils/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

interface ProjectModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function ProjectModal({ item, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!item) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030705]/88 p-4 backdrop-blur-md md:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className={`modal-panel relative max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-emerald-500/25 bg-[#07100c] shadow-2xl ${
          item.hideImageScrim
            ? 'max-w-4xl'
            : 'max-w-5xl md:grid md:grid-cols-12 md:overflow-hidden'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail proyek"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/25 bg-[#050a08]/90 text-zinc-200 backdrop-blur-sm transition-colors hover:border-emerald-400/70 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div
          className={`relative overflow-hidden ${item.imageSurface ?? 'bg-[#040806]'} ${
            item.hideImageScrim
              ? 'flex aspect-[16/9] max-h-[300px] w-full items-center justify-center border-b border-emerald-500/15'
              : 'aspect-[16/10] w-full md:col-span-5 md:aspect-auto md:min-h-[460px]'
          }`}
        >
          <ImageWithFallback
            src={item.imageUrl}
            alt={item.imageAlt}
            title={item.title}
            className={`h-full w-full ${
              item.imageFit === 'contain'
                ? 'object-contain object-center p-2 sm:p-4'
                : 'object-cover object-center'
            }`}
          />
          {!item.hideImageScrim ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07100c]/85 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#07100c]/30"
            />
          ) : null}
        </div>

        <div
          className={`flex flex-col justify-between p-6 md:p-8 ${
            item.hideImageScrim
              ? ''
              : 'md:col-span-7 md:max-h-[90vh] md:overflow-y-auto md:pr-14'
          }`}
        >
          <div>
            <p className="font-mono text-xs text-emerald-400 tabular-nums">
              {formatProjectIndex(item.index)}
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              {item.sourceLabel}
              {item.locationOrContext ? (
                <>
                  <span aria-hidden="true" className="mx-2 text-zinc-600">
                    ·
                  </span>
                  {item.locationOrContext}
                </>
              ) : null}
            </p>

            <h2
              id="project-modal-title"
              className="mt-2.5 font-display text-2xl font-bold tracking-tight text-zinc-50 md:text-3xl"
            >
              {item.title}
            </h2>

            <p className="mt-4 text-sm md:text-[15px] text-zinc-300 leading-relaxed">
              {item.fullStory}
            </p>

            <div className="mt-6 border-t border-zinc-800/80 pt-5">
              <h3 className="font-mono text-xs text-zinc-400">Sorotan Utama</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
                {item.highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-emerald-400 tabular-nums mt-0.5">
                      {formatProjectIndex(idx + 1)}
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-zinc-800/80 pt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs text-zinc-400">
              {item.tags.join(' · ')}
            </p>

            {item.githubUrl ? (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0"
              >
                Lihat di GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="font-mono text-xs text-zinc-500">
                Prototipe AI Studio
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
