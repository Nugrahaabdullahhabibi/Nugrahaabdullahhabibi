import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LanyardBadge } from './LanyardBadge';
import { HeroStats } from './HeroStats';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-6 pb-20 pt-2 md:px-10 md:pb-28 md:pt-0"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left: Solid + Hollow Outline Hero Display Name matching reference reel */}
        <div className="pt-8 lg:col-span-7 lg:pt-14">
          <p className="mb-4 font-mono text-xs text-emerald-400 md:text-sm">
            {PROFILE.greeting}
          </p>

          <h1
            aria-label={PROFILE.name}
            className="font-display font-extrabold leading-[0.92] tracking-tight"
            style={{ fontSize: 'clamp(2.7rem, 6.2vw, 5.1rem)' }}
          >
            <span className="block text-zinc-50">{PROFILE.firstName}</span>
            <span className="block text-zinc-50">{PROFILE.middleName}</span>
            <span className="hero-outline-text mt-1 block">
              {PROFILE.lastName}
            </span>
          </h1>

          <p className="mt-6 text-base font-medium text-zinc-300 md:text-lg">
            {PROFILE.rolePrefix}{' '}
            <span className="font-semibold text-emerald-400">
              {PROFILE.roleHighlight}
            </span>{' '}
            <span className="text-zinc-500">— {PROFILE.institution}</span>
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            {PROFILE.heroDescription}
          </p>

          {/* Subtle location + availability row (with blinking emerald dot explicitly requested) */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-400">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true" className="hidden text-zinc-700 sm:inline">
              ·
            </span>
            <span className="inline-flex items-center gap-2 text-zinc-300">
              <span
                aria-hidden="true"
                className="status-dot-pulse inline-block h-2 w-2 rounded-full bg-emerald-400"
              />
              {PROFILE.availability}
            </span>
          </div>

          {/* Primary & secondary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0"
            >
              Lihat Proyek
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-emerald-500/25 bg-[#091410]/80 px-6 py-3 text-sm font-semibold text-zinc-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Kontak Saya
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 px-2 py-2 font-mono text-xs text-zinc-400 transition-colors hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0"
            >
              GitHub Profile
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <HeroStats />
        </div>

        {/* Right: Signature hanging lanyard ID card */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <LanyardBadge />
        </div>
      </div>
    </section>
  );
}
