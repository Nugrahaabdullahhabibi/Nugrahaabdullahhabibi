import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT_SLOTS, PROFILE } from '../data/portfolioData';
import { formatContactActionLabel } from '../utils/portfolio';
import { Reveal } from './Reveal';

export function ContactFooter() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-emerald-500/15 bg-[#040806]/85"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        {/* Contact directory */}
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-emerald-400">
                Kolaborasi &amp; Diskusi Proyek
              </p>
              <h2
                className="mt-3 font-display font-extrabold tracking-tight leading-[1.03]"
                style={{
                  fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                <span className="text-zinc-50">Let&apos;s build </span>
                <span className="text-emerald-400">something useful.</span>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-400 md:text-base">
                Terbuka untuk kolaborasi proyek web interaktif, pengembangan PWA,
                dan sistem informasi berbasis kebutuhan nyata.
              </p>
              <p className="mt-3 font-mono text-xs text-zinc-400">
                Alamat: {PROFILE.location}
              </p>
              <div className="mt-7">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  Kunjungi GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="glass-card divide-y divide-emerald-500/15 overflow-hidden rounded-2xl">
                {CONTACT_SLOTS.map((slot) => {
                  const isCopied = copiedId === slot.id;
                  return (
                    <div
                      key={slot.id}
                      className="flex items-center justify-between gap-4 px-5 py-4"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-zinc-500">
                          {slot.label}
                          <span aria-hidden="true" className="mx-1.5 text-zinc-700">
                            ·
                          </span>
                          <span
                            className={
                              slot.isPlaceholder
                                ? 'text-zinc-500'
                                : 'text-emerald-400'
                            }
                          >
                            {formatContactActionLabel(slot)}
                          </span>
                        </p>
                        {slot.href ? (
                          <a
                            href={slot.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 block truncate text-sm font-medium text-zinc-100 transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                          >
                            {slot.value}
                          </a>
                        ) : (
                          <p className="mt-1 truncate text-sm font-medium text-zinc-400">
                            {slot.value}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(slot.id, slot.templateToCopy)}
                        aria-label={
                          isCopied ? `${slot.label} tersalin` : slot.copyHint
                        }
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-[#060d0a] text-zinc-400 transition-colors hover:border-emerald-400/60 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
              {copiedId && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-2 font-mono text-xs text-emerald-400"
                >
                  Tersalin ke clipboard.
                </p>
              )}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-emerald-500/15 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-zinc-500">
            © 2026 {PROFILE.name}.
          </p>
          <p className="font-mono text-xs text-zinc-500">
            {PROFILE.program} · {PROFILE.institution}
          </p>
        </div>
      </div>
    </footer>
  );
}
