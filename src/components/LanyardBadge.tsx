import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import QRCode from 'qrcode';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  clampDragOffset,
  computeCardTilt,
  computeStrapCurve,
  INITIAL_LANYARD_STATE,
  isClickInteraction,
  isLanyardSettled,
  stepLanyardSpring,
  type LanyardState,
} from '../utils/lanyardPhysics';
import { ImageWithFallback } from './ImageWithFallback';

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 2, 1, 3, 1, 2, 1, 2];

// SVG anchor geometry in local stage coordinates (400 x 560)
const ANCHOR_X = 200;
const ANCHOR_Y = 0;
const REST_STRAP_LEN = 114;

export function LanyardBadge() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  // DOM refs for 60fps imperative transforms (zero React re-renders per frame)
  const cardMotionRef = useRef<HTMLDivElement>(null);
  const claspRef = useRef<HTMLDivElement>(null);
  const strapPathMainRef = useRef<SVGPathElement>(null);
  const strapPathStitchLeftRef = useRef<SVGPathElement>(null);
  const strapPathStitchRightRef = useRef<SVGPathElement>(null);
  const strapPathTextRef = useRef<SVGPathElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const glossFrontRef = useRef<HTMLDivElement>(null);
  const glossBackRef = useRef<HTMLDivElement>(null);

  // Physics & pointer tracking refs
  const physRef = useRef<LanyardState>({ ...INITIAL_LANYARD_STATE });
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    baseX: number;
    baseY: number;
    lastX: number;
    lastY: number;
    lastTs: number;
  } | null>(null);
  const draggingRef = useRef(false);
  const reducedMotionRef = useRef(false);

  // Generate genuine scannable QR code pointing to GitHub profile
  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(PROFILE.githubUrl, {
      width: 148,
      margin: 1,
      color: {
        dark: '#050a08',
        light: '#ecfdf5',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    if (typeof window !== 'undefined') {
      reducedMotionRef.current = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const applyVisualState = useCallback((state: LanyardState) => {
    const endX = ANCHOR_X + state.x;
    const endY = REST_STRAP_LEN + state.y;
    const { pathD, strapRotationDeg } = computeStrapCurve(
      ANCHOR_X,
      ANCHOR_Y,
      endX,
      endY
    );

    strapPathMainRef.current?.setAttribute('d', pathD);
    strapPathStitchLeftRef.current?.setAttribute('d', pathD);
    strapPathStitchRightRef.current?.setAttribute('d', pathD);
    strapPathTextRef.current?.setAttribute('d', pathD);

    if (claspRef.current) {
      claspRef.current.style.transform = `translate3d(${state.x.toFixed(
        2
      )}px, ${state.y.toFixed(2)}px, 0) rotate(${strapRotationDeg.toFixed(2)}deg)`;
    }

    if (cardMotionRef.current) {
      cardMotionRef.current.style.transform = `translate3d(${state.x.toFixed(
        2
      )}px, ${state.y.toFixed(2)}px, 0) rotate(${state.angle.toFixed(2)}deg)`;
    }
  }, []);

  // Initialize strap geometry on mount & cancel loop on unmount
  useEffect(() => {
    applyVisualState(physRef.current);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [applyVisualState]);

  const startSpringLoop = useCallback(() => {
    if (reducedMotionRef.current) {
      physRef.current = { ...INITIAL_LANYARD_STATE };
      applyVisualState(physRef.current);
      return;
    }
    if (rafRef.current !== null) return;
    lastTimeRef.current = performance.now();

    const tick = (now: number) => {
      if (draggingRef.current) {
        rafRef.current = null;
        return;
      }

      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      const next = stepLanyardSpring(physRef.current, dt);
      physRef.current = next;
      applyVisualState(next);

      if (isLanyardSettled(next)) {
        physRef.current = { ...INITIAL_LANYARD_STATE };
        applyVisualState(physRef.current);
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [applyVisualState]);

  const applyTilt = useCallback((clientX: number, clientY: number) => {
    const el = tiltRef.current;
    if (!el || reducedMotionRef.current) return;
    const rect = el.getBoundingClientRect();
    const normX = (clientX - rect.left) / rect.width - 0.5;
    const normY = (clientY - rect.top) / rect.height - 0.5;
    const { rotateX, rotateY, glossX, glossY } = computeCardTilt(normX, normY);

    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    [glossFrontRef.current, glossBackRef.current].forEach((gloss) => {
      if (!gloss) return;
      gloss.style.setProperty('--gloss-x', `${glossX}%`);
      gloss.style.setProperty('--gloss-y', `${glossY}%`);
      gloss.style.opacity = '1';
    });
  }, []);

  const resetTilt = useCallback(() => {
    const el = tiltRef.current;
    if (el) {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
    [glossFrontRef.current, glossBackRef.current].forEach((gloss) => {
      if (gloss) gloss.style.opacity = '0';
    });
  }, []);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Allow direct click on links inside back face without starting drag/flip
    if ((e.target as HTMLElement).closest('a')) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    draggingRef.current = true;
    setIsDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      baseX: physRef.current.x,
      baseY: physRef.current.y,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTs: performance.now(),
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (draggingRef.current && dragStartRef.current) {
      const ds = dragStartRef.current;
      const rawDx = ds.baseX + (e.clientX - ds.clientX);
      const rawDy = ds.baseY + (e.clientY - ds.clientY);
      const clamped = clampDragOffset(rawDx, rawDy, 175);

      const now = performance.now();
      const dtSec = Math.max((now - ds.lastTs) / 1000, 0.008);
      const instVx = (e.clientX - ds.lastX) / dtSec;
      const instVy = (e.clientY - ds.lastY) / dtSec;

      ds.lastX = e.clientX;
      ds.lastY = e.clientY;
      ds.lastTs = now;

      const angle = Math.max(-28, Math.min(28, -clamped.x * 0.14));
      physRef.current = {
        x: clamped.x,
        y: clamped.y,
        vx: instVx * 0.35,
        vy: instVy * 0.35,
        angle,
        vAngle: 0,
      };
      applyVisualState(physRef.current);
      return;
    }

    // Smooth 3D tilt + hologram gloss while hovering
    applyTilt(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !dragStartRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const ds = dragStartRef.current;
    const wasClick = isClickInteraction(
      ds.clientX,
      ds.clientY,
      e.clientX,
      e.clientY,
      6
    );

    draggingRef.current = false;
    dragStartRef.current = null;
    setIsDragging(false);

    if (wasClick) {
      setIsFlipped((prev) => !prev);
      // Add a tiny celebratory nudge on flip
      physRef.current = {
        ...physRef.current,
        vAngle: (isFlipped ? -1 : 1) * 42,
      };
    }

    startSpringLoop();
  };

  const handlePointerCancel = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    dragStartRef.current = null;
    setIsDragging(false);
    startSpringLoop();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  const isIdleActive = !isDragging && !isHovered;

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Subtle emerald ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
      />

      {/* Interactive Physics Stage */}
      <div
        data-testid="lanyard-stage"
        className={`relative h-[535px] w-[360px] max-w-full sm:w-[400px] ${
          isIdleActive ? 'lanyard-idle-sway' : 'lanyard-paused'
        }`}
      >
        {/* Dynamic curved woven lanyard strap SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 540"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient id="strapGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090f0c" />
              <stop offset="50%" stopColor="#12211b" />
              <stop offset="100%" stopColor="#0b1511" />
            </linearGradient>
            <path id="lanyard-text-path" ref={strapPathTextRef} d="M 200 0 Q 200 60 200 114" />
          </defs>

          {/* Main strap webbing */}
          <path
            ref={strapPathMainRef}
            d="M 200 0 Q 200 60 200 114"
            stroke="url(#strapGrad)"
            strokeWidth="38"
            strokeLinecap="butt"
          />
          {/* Subtle emerald edge stitching */}
          <path
            ref={strapPathStitchLeftRef}
            d="M 200 0 Q 200 60 200 114"
            stroke="rgba(52, 211, 153, 0.25)"
            strokeWidth="38"
            strokeDasharray="1 10"
            opacity="0.4"
          />
          <path
            ref={strapPathStitchRightRef}
            d="M 200 0 Q 200 60 200 114"
            stroke="rgba(167, 243, 208, 0.12)"
            strokeWidth="2"
            strokeDasharray="3 5"
          />
          <text
            fill="rgba(167, 243, 208, 0.32)"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.22em"
          >
            <textPath href="#lanyard-text-path" startOffset="14%">
              NUGRAHA
            </textPath>
          </text>
        </svg>

        {/* Metallic clasp following strap end */}
        <div
          ref={claspRef}
          aria-hidden="true"
          style={{
            left: '50%',
            top: `${REST_STRAP_LEN - 6}px`,
            marginLeft: '-24px',
            transformOrigin: 'center top',
          }}
          className="pointer-events-none absolute z-10 flex w-12 flex-col items-center"
        >
          <div className="h-2.5 w-11 rounded-sm border border-zinc-500/80 bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-900 shadow-md" />
          <div className="h-4 w-5 rounded-b-md border-x border-b border-zinc-400/70 bg-gradient-to-b from-zinc-500 to-zinc-900" />
          <div className="-mt-1 h-2.5 w-8 rounded-full border border-zinc-400/80 bg-[#050a08]" />
        </div>

        {/* Draggable + Swinging Card Anchor */}
        <div
          ref={cardMotionRef}
          style={{
            left: '50%',
            top: `${REST_STRAP_LEN + 18}px`,
            marginLeft: '-142px',
            transformOrigin: 'center -12px',
          }}
          className="absolute z-20 w-[284px]"
        >
          {/* Hover 3D Perspective Tilt Wrapper */}
          <div
            ref={tiltRef}
            style={{
              transition: isDragging
                ? 'none'
                : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              transformStyle: 'preserve-3d',
            }}
            className="card-flip-stage"
          >
            {/* Interactive Flip Trigger */}
            <div
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label={
                isFlipped
                  ? 'Kartu ID sisi belakang. Klik untuk kembali ke sisi depan, atau geser untuk mengayun.'
                  : 'Kartu ID Nugraha Abdullah Habibi. Klik untuk membalik kartu, atau geser untuk mengayun.'
              }
              data-testid="lanyard-card"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              onPointerEnter={() => setIsHovered(true)}
              onPointerLeave={() => {
                setIsHovered(false);
                resetTilt();
              }}
              onKeyDown={handleKeyDown}
              style={{
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                touchAction: 'none',
              }}
              className={`card-flip-inner relative h-[402px] w-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#050a08] ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* FRONT FACE */}
              <div className="card-face absolute inset-0 overflow-hidden rounded-2xl border border-emerald-400/30 bg-gradient-to-b from-[#0b1713] via-[#070f0c] to-[#050908] shadow-[0_32px_70px_-18px_rgba(0,0,0,0.92),0_0_45px_-14px_rgba(16,185,129,0.35)]">
                {/* Punch-hole slot */}
                <div
                  aria-hidden="true"
                  className="mx-auto mt-3 h-2 w-12 rounded-full border border-zinc-700/80 bg-[#040706] shadow-inner"
                />

                {/* Hologram Gloss Overlay */}
                <div
                  ref={glossFrontRef}
                  aria-hidden="true"
                  style={{ opacity: 0 }}
                  className="hologram-gloss pointer-events-none absolute inset-0 z-20 rounded-2xl"
                />

                <div className="relative flex h-[calc(100%-20px)] flex-col justify-between px-4 pt-2.5 pb-4">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-emerald-400/85">
                    <span>ID · 2026</span>
                    <span className="text-zinc-500">POLITEKNIK SUKABUMI</span>
                  </div>

                  {/* Monochrome editorial portrait (original attached photo) */}
                  <div className="relative flex-1 overflow-hidden rounded-xl border border-emerald-500/25 bg-[#09090b]">
                    <ImageWithFallback
                      src={PROFILE.portraitImageUrl}
                      alt={PROFILE.portraitImageAlt}
                      title={PROFILE.name}
                      className="portrait-editorial-img portrait-crop-lanyard pointer-events-none select-none"
                    />
                    <div
                      aria-hidden="true"
                      className="portrait-vignette-lanyard pointer-events-none absolute inset-0"
                    />
                    <div className="relative z-10 flex h-full flex-col justify-end p-3.5 text-center">
                      <p className="font-display text-[17px] font-extrabold leading-tight tracking-tight text-zinc-50 whitespace-nowrap">
                        {PROFILE.firstName} {PROFILE.middleName}
                      </p>
                      <p className="font-display text-base font-extrabold leading-tight tracking-tight text-emerald-400">
                        {PROFILE.lastName}
                      </p>
                      <p className="mt-1 font-mono text-[9.5px] tracking-[0.22em] text-zinc-300/90">
                        WEB BUILDER
                      </p>
                    </div>
                  </div>

                  {/* Footer with barcode */}
                  <div className="mt-3 flex items-center justify-between gap-3 border-t border-emerald-500/15 pt-2.5">
                    <div>
                      <p className="font-mono text-[10px] text-zinc-400">
                        D3 Teknik Komputer
                      </p>
                      <p className="font-mono text-[10px] text-emerald-400/85">
                        Sukabumi, ID
                      </p>
                    </div>
                    <div
                      aria-hidden="true"
                      className="flex h-6 items-stretch gap-[2px] opacity-75"
                    >
                      {BARCODE_WIDTHS.map((w, idx) => (
                        <span
                          key={idx}
                          className="bg-zinc-300/85"
                          style={{ width: `${w}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* BACK FACE */}
              <div className="card-face card-face-back absolute inset-0 overflow-hidden rounded-2xl border border-emerald-400/35 bg-gradient-to-b from-[#091511] via-[#06100c] to-[#040806] shadow-[0_32px_70px_-18px_rgba(0,0,0,0.92),0_0_45px_-14px_rgba(16,185,129,0.4)]">
                {/* Punch-hole slot */}
                <div
                  aria-hidden="true"
                  className="mx-auto mt-3 h-2 w-12 rounded-full border border-zinc-700/80 bg-[#040706] shadow-inner"
                />

                {/* Hologram Gloss Overlay */}
                <div
                  ref={glossBackRef}
                  aria-hidden="true"
                  style={{ opacity: 0 }}
                  className="hologram-gloss pointer-events-none absolute inset-0 z-20 rounded-2xl"
                />

                <div className="relative flex h-[calc(100%-20px)] flex-col justify-between px-5 pt-3 pb-5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] text-emerald-400/85">
                      <span>PASS · BACK</span>
                      <span className="inline-flex items-center gap-1 text-zinc-400">
                        <RotateCw className="h-3 w-3" aria-hidden="true" />
                        FLIP
                      </span>
                    </div>

                    <div className="mt-4 border-b border-emerald-500/15 pb-3.5">
                      <p className="font-display text-lg font-extrabold tracking-tight text-zinc-50">
                        {PROFILE.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-emerald-400">
                        {PROFILE.program} · {PROFILE.institution}
                      </p>
                    </div>

                    <div className="mt-3.5 space-y-2 text-[11px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-zinc-500">Status</span>
                        <span className="font-mono text-emerald-300">
                          Open to Collaborate
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-zinc-500">Fokus</span>
                        <span className="font-mono text-zinc-300">
                          Web App · PWA · Data
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-zinc-500">Basis</span>
                        <span className="font-mono text-zinc-300">
                          {PROFILE.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Real Scannable GitHub QR Code */}
                  <div className="mt-4 flex flex-col items-center">
                    <div className="rounded-xl border border-emerald-400/35 bg-[#ecfdf5] p-2 shadow-lg">
                      {qrDataUrl ? (
                        <img
                          src={qrDataUrl}
                          alt="QR code menuju profil GitHub Nugraha Abdullah Habibi"
                          className="pointer-events-none h-28 w-28"
                        />
                      ) : (
                        <div className="flex h-28 w-28 items-center justify-center font-mono text-[10px] text-zinc-700">
                          Memuat QR…
                        </div>
                      )}
                    </div>

                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-emerald-400 transition-colors hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                      github.com/Nugrahaabdullahhabibi
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet interaction hint */}
      <p className="mt-2 font-mono text-[11px] text-zinc-500">
        Geser untuk ayun · Klik untuk balik
      </p>
    </div>
  );
}
