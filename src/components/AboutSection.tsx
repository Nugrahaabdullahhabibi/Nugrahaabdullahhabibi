import { useState } from 'react';
import {
  EDUCATION_JOURNEY,
  ORGANIZATION_EXPERIENCES,
  PROFILE,
  type OrganizationItem,
} from '../data/portfolioData';
import { formatProjectIndex } from '../utils/portfolio';
import { ImageWithFallback } from './ImageWithFallback';
import { OrgCardGallery } from './OrgCardGallery';
import { OrgPhotoLightbox } from './OrgPhotoLightbox';
import { Reveal } from './Reveal';

export function AboutSection() {
  const [lightboxState, setLightboxState] = useState<{
    item: OrganizationItem;
    index: number;
  } | null>(null);

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28"
    >
      {/* Part 1: Tentang Saya split with glowing circular emerald portrait */}
      <Reveal>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              className="font-display text-4xl font-extrabold tracking-tight md:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-zinc-50">Tentang </span>
              <span className="text-emerald-400">Saya</span>
            </h2>
            <p className="mt-2 font-mono text-xs text-emerald-400/80">
              {PROFILE.program} · {PROFILE.institution}
            </p>

            <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-zinc-300/90 md:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-emerald-500/15 pt-5 font-mono text-xs text-zinc-400">
              {PROFILE.aboutPillars.map((pillar, idx) => (
                <span key={pillar} className="inline-flex items-center gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>{pillar}</span>
                  {idx < PROFILE.aboutPillars.length - 1 ? (
                    <span aria-hidden="true" className="ml-2 text-zinc-700">
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Circular glowing emerald portrait frame */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-emerald-500/12 blur-2xl"
              />
              <div className="portrait-halo relative h-64 w-64 overflow-hidden rounded-full bg-[#050a08] p-2 sm:h-72 sm:w-72 md:h-80 md:w-80">
                <div className="relative h-full w-full overflow-hidden rounded-full border border-emerald-400/30 bg-[#09090b]">
                  <div className="relative h-full w-full transition-transform duration-700 ease-out hover:scale-105">
                    <ImageWithFallback
                      src={PROFILE.portraitImageUrl}
                      alt={PROFILE.portraitImageAlt}
                      title={PROFILE.name}
                      className="portrait-editorial-img portrait-crop-about select-none"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="portrait-vignette-about pointer-events-none absolute inset-0 rounded-full"
                  />
                </div>
              </div>
              <p className="mt-4 text-center font-mono text-[11px] text-emerald-400/80">
                {PROFILE.location}
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Part 2: Perjalanan Pendidikan (4 items, newest to oldest) */}
      <Reveal delayMs={90} className="mt-16">
        <div className="glass-card relative overflow-hidden rounded-3xl p-6 md:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-4 border-b border-emerald-500/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-emerald-400/80">
                Riwayat Akademik
              </p>
              <h3 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                <span className="text-zinc-50">Perjalanan </span>
                <span className="text-emerald-400">Pendidikan</span>
              </h3>
            </div>
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              2013 — Sekarang
            </span>
          </div>

          <div className="relative mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Subtle connecting emerald path line on desktop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 32"
              className="pointer-events-none absolute -top-5 left-0 hidden h-8 w-full lg:block"
              fill="none"
            >
              <path
                d="M 40 16 Q 200 2 350 16 T 660 16 T 960 16"
                stroke="rgba(52, 211, 153, 0.38)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <circle cx="40" cy="16" r="3.5" fill="#34d399" />
              <circle cx="350" cy="16" r="3" fill="#10b981" />
              <circle cx="660" cy="16" r="3" fill="#10b981" />
              <circle cx="960" cy="16" r="3" fill="#059669" />
            </svg>

            {EDUCATION_JOURNEY.map((step) => (
              <div
                key={step.index}
                className="flex flex-col justify-between rounded-2xl border border-emerald-500/15 bg-[#050b09]/75 p-5 transition-colors hover:border-emerald-400/40"
              >
                <div>
                  <p className="font-mono text-xs text-emerald-400 tabular-nums">
                    {formatProjectIndex(step.index)}
                    <span aria-hidden="true" className="mx-1.5 text-zinc-700">
                      ·
                    </span>
                    <span className="text-zinc-400">{step.period}</span>
                  </p>
                  <h4 className="mt-3 font-display text-lg font-bold leading-snug text-zinc-50">
                    {step.title}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-emerald-300/80">
                    {step.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Part 3: Pengalaman Organisasi */}
      <Reveal delayMs={130} className="mt-8">
        <div className="glass-card relative overflow-hidden rounded-3xl p-6 md:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-emerald-500/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-emerald-400/80">
                Kepemimpinan &amp; Kontribusi
              </p>
              <h3 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                <span className="text-zinc-50">Pengalaman </span>
                <span className="text-emerald-400">Organisasi</span>
              </h3>
            </div>
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              {formatProjectIndex(ORGANIZATION_EXPERIENCES.length)} peran
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ORGANIZATION_EXPERIENCES.map((org) => (
              <article
                key={org.index}
                className="flex flex-col justify-between rounded-2xl border border-emerald-500/15 bg-[#050b09]/75 p-6 transition-colors hover:border-emerald-400/40"
              >
                <div>
                  {org.photos && org.photos.length > 0 ? (
                    <OrgCardGallery
                      role={org.role}
                      photos={org.photos}
                      onOpenLightbox={(index) =>
                        setLightboxState({ item: org, index })
                      }
                    />
                  ) : null}

                  <p className="font-mono text-xs text-emerald-400 tabular-nums">
                    {formatProjectIndex(org.index)}
                    <span aria-hidden="true" className="mx-2 text-zinc-700">
                      ·
                    </span>
                    <span className="text-zinc-400">{org.period}</span>
                  </p>
                  <h4 className="mt-3 font-display text-xl font-bold text-zinc-50">
                    {org.role}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-zinc-400">
                    {org.organization}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300/90">
                    {org.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-emerald-500/15 pt-4 font-mono text-xs text-emerald-400/85 leading-relaxed">
                  {org.highlights.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      <OrgPhotoLightbox
        item={lightboxState?.item ?? null}
        initialIndex={lightboxState?.index ?? 0}
        onClose={() => setLightboxState(null)}
      />
    </section>
  );
}
