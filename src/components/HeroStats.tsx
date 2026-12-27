import { useEffect, useRef, useState } from 'react';
import { HERO_STATS } from '../data/portfolioData';
import { interpolateCounterValue } from '../utils/portfolio';

const COUNTER_DURATION_MS = 1500;

export function HeroStats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [values, setValues] = useState<number[]>(() =>
    HERO_STATS.map((item) => item.start)
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValues(HERO_STATS.map((item) => item.target));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / COUNTER_DURATION_MS);
      setValues(
        HERO_STATS.map((item) =>
          interpolateCounterValue(item.start, item.target, progress)
        )
      );
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasStarted]);

  return (
    <div
      ref={containerRef}
      aria-label="Statistik singkat portofolio"
      className="mt-10 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-4"
    >
      {HERO_STATS.map((stat, idx) => (
        <div
          key={stat.id}
          className="glass-card rounded-xl px-3 py-3.5 text-left sm:px-4 sm:py-4"
        >
          <p className="bg-gradient-to-br from-zinc-50 via-emerald-200 to-emerald-400 bg-clip-text font-display text-2xl font-bold leading-none tracking-tight text-transparent tabular-nums sm:text-3xl">
            {values[idx]}
            {stat.suffix}
          </p>
          <p className="mt-1.5 font-mono text-[10px] leading-snug tracking-wide text-zinc-400 sm:text-[11px]">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
