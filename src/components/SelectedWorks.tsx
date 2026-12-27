import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  SELECTED_WORKS,
  type PortfolioItem,
  type ProjectCategory,
} from '../data/portfolioData';
import {
  PROJECT_FILTERS,
  filterProjectsByCategory,
  formatProjectCountLabel,
  formatProjectIndex,
} from '../utils/portfolio';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';

interface SelectedWorksProps {
  onSelectItem: (item: PortfolioItem) => void;
}

export function SelectedWorks({ onSelectItem }: SelectedWorksProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const filteredWorks = filterProjectsByCategory(SELECTED_WORKS, activeFilter);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-6 border-b border-emerald-500/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs text-emerald-400">
              Selected Works · GitHub &amp; AI Studio
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-zinc-50">Proyek </span>
              <span className="text-emerald-400">Pilihan</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end">
            <span
              data-testid="projects-count"
              className="font-mono text-xs text-zinc-400 tabular-nums"
            >
              {formatProjectCountLabel(filteredWorks.length)}
            </span>

            {/* Interactive category filter controls */}
            <div
              role="group"
              aria-label="Filter kategori proyek"
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/20 bg-[#07110d]/85 p-1"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                      isActive
                        ? 'bg-zinc-800 text-zinc-50'
                        : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Bento Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filteredWorks.map((project, idx) => {
          const isFeaturedFull =
            activeFilter === 'all' && project.kind === 'featured';

          return (
            <Reveal
              key={project.id}
              delayMs={idx * 70}
              className={isFeaturedFull ? 'lg:col-span-2' : ''}
            >
              <article
                className={`glass-card group flex h-full flex-col overflow-hidden rounded-2xl hover:-translate-y-0.5 ${
                  isFeaturedFull ? 'lg:grid lg:grid-cols-12 lg:items-stretch' : ''
                }`}
              >
                {/* Project image frame */}
                <div
                  className={`relative overflow-hidden border-emerald-500/15 ${
                    project.imageSurface ?? 'bg-zinc-950'
                  } ${
                    isFeaturedFull
                      ? 'aspect-[16/9] border-b lg:col-span-7 lg:border-b-0 lg:border-r lg:aspect-auto lg:min-h-[380px] flex items-center justify-center'
                      : 'aspect-[16/9] border-b flex items-center justify-center'
                  }`}
                >
                  <ImageWithFallback
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    title={project.title}
                    className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                      project.imageFit === 'contain'
                        ? project.id === 'bozzz-heritage'
                          ? 'object-contain object-center p-1 sm:p-2'
                          : 'object-contain object-center p-2 sm:p-3'
                        : 'object-cover object-center'
                    }`}
                  />
                  {!project.hideImageScrim ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/60 via-transparent to-transparent"
                    />
                  ) : null}
                </div>

                {/* Editorial project copy & actions */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 md:p-8 ${
                    isFeaturedFull ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <p className="font-mono text-xs text-zinc-400 tabular-nums">
                      <span className="text-emerald-400 font-medium">
                        {formatProjectIndex(project.index)}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-zinc-600">
                        ·
                      </span>
                      <span>{project.shortSubtitle}</span>
                      <span aria-hidden="true" className="mx-2 text-zinc-600">
                        ·
                      </span>
                      <span>{project.year}</span>
                    </p>

                    <h3
                      className={`mt-3 font-display font-bold tracking-tight text-zinc-50 ${
                        isFeaturedFull ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm md:text-[15px] text-zinc-400 leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Clean unboxed monospace tech tags */}
                    <p className="mt-6 font-mono text-xs text-emerald-400/90 leading-relaxed">
                      {project.tags.join(' · ')}
                    </p>
                  </div>

                  {/* Card action bar */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-zinc-100 transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 whitespace-nowrap"
                      >
                        Lihat di GitHub
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => onSelectItem(project)}
                      aria-label={`Lihat detail proyek ${project.title}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-emerald-400/50 hover:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Detail Proyek
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
