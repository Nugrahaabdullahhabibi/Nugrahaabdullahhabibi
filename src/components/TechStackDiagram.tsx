import { useState } from 'react';
import {
  BarChart3,
  Bot,
  Boxes,
  Code2,
  GitBranch,
  Globe,
  Layers,
  ShieldCheck,
  Table2,
  Target,
  Users,
  WifiOff,
} from 'lucide-react';
import { TECH_NODES, type TechNodeItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

const ICON_MAP: Record<string, typeof Code2> = {
  'web-dev': Globe,
  pwa: WifiOff,
  'ui-ux': Layers,
  'data-viz': BarChart3,
  'sheets-api': Table2,
  'role-auth': ShieldCheck,
  'git-github': GitBranch,
  'ai-building': Bot,
  leadership: Users,
  'project-mgmt': Target,
  logistics: Boxes,
};

// Y positions along a 0..360 viewBox for 4 nodes per side
const NODE_Y = [46, 136, 226, 316];
const HUB_Y = 180;

export function TechStackDiagram() {
  const leftNodes = TECH_NODES.filter((n) => n.side === 'left');
  const rightNodes = TECH_NODES.filter((n) => n.side === 'right');
  const leadershipNodes = TECH_NODES.filter((n) => n.side === 'leadership');
  const [selectedId, setSelectedId] = useState<string>(TECH_NODES[0].id);

  const selectedNode: TechNodeItem =
    TECH_NODES.find((n) => n.id === selectedId) ?? TECH_NODES[0];

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24"
    >
      <Reveal>
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-emerald-500/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs text-emerald-400">
              Teknis, Kepemimpinan &amp; Manajemen
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-zinc-50">Tech Stack </span>
              <span className="text-emerald-400">&amp; Keahlian</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-400">
            Pilih node untuk melihat fokus keahlian
          </p>
        </div>
      </Reveal>

      <Reveal delayMs={80}>
        <div className="glass-card relative overflow-hidden rounded-3xl p-6 md:p-10">
          {/* Desktop Hub-and-Spoke Circuit Diagram */}
          <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-0">
            {/* Left 4 nodes */}
            <div className="flex flex-col gap-4 lg:col-span-4">
              {leftNodes.map((node) => {
                const Icon = ICON_MAP[node.id] ?? Code2;
                const isActive = selectedId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setSelectedId(node.id)}
                    onClick={() => setSelectedId(node.id)}
                    className={`flex min-h-[72px] w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                      isActive
                        ? 'border-emerald-400/70 bg-emerald-950/45 shadow-[0_0_24px_-8px_rgba(16,185,129,0.5)]'
                        : 'border-emerald-500/15 bg-[#060d0a]/80 hover:border-emerald-400/40'
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                        isActive
                          ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                          : 'border-emerald-500/15 bg-zinc-950 text-zinc-400'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-display text-sm font-bold text-zinc-50 md:text-base">
                        {node.name}
                      </span>
                      <span className="block truncate font-mono text-[11px] text-zinc-400">
                        {node.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Center SVG circuit hub (desktop) */}
            <div className="relative hidden h-[360px] lg:col-span-4 lg:flex lg:items-center lg:justify-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 360 360"
                className="absolute inset-0 h-full w-full"
                fill="none"
              >
                {/* Left connector paths */}
                {leftNodes.map((node, idx) => {
                  const y = NODE_Y[idx];
                  const isActive = selectedId === node.id;
                  const pathD = `M 0 ${y} C 68 ${y}, 76 ${HUB_Y}, 126 ${HUB_Y}`;
                  return (
                    <g key={node.id}>
                      <path
                        d={pathD}
                        stroke={
                          isActive
                            ? 'rgba(52, 211, 153, 0.9)'
                            : 'rgba(16, 185, 129, 0.22)'
                        }
                        strokeWidth={isActive ? 2 : 1.25}
                      />
                      {isActive && (
                        <path
                          d={pathD}
                          stroke="#a7f3d0"
                          strokeWidth={1.5}
                          className="circuit-line-active"
                        />
                      )}
                      <circle
                        cx="4"
                        cy={y}
                        r={isActive ? 3.5 : 2.5}
                        fill={isActive ? '#34d399' : '#10b981'}
                      />
                    </g>
                  );
                })}

                {/* Right connector paths */}
                {rightNodes.map((node, idx) => {
                  const y = NODE_Y[idx];
                  const isActive = selectedId === node.id;
                  const pathD = `M 360 ${y} C 292 ${y}, 284 ${HUB_Y}, 234 ${HUB_Y}`;
                  return (
                    <g key={node.id}>
                      <path
                        d={pathD}
                        stroke={
                          isActive
                            ? 'rgba(52, 211, 153, 0.9)'
                            : 'rgba(16, 185, 129, 0.22)'
                        }
                        strokeWidth={isActive ? 2 : 1.25}
                      />
                      {isActive && (
                        <path
                          d={pathD}
                          stroke="#a7f3d0"
                          strokeWidth={1.5}
                          className="circuit-line-active"
                        />
                      )}
                      <circle
                        cx="356"
                        cy={y}
                        r={isActive ? 3.5 : 2.5}
                        fill={isActive ? '#34d399' : '#10b981'}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Glowing central TECH STACK hub */}
              <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-emerald-400/50 bg-[#06120d] shadow-[0_0_50px_-10px_rgba(16,185,129,0.55)]">
                <Code2
                  className="mb-1.5 h-6 w-6 text-emerald-400"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-zinc-100">
                  TECH
                </span>
                <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-emerald-400">
                  STACK
                </span>
              </div>
            </div>

            {/* Right 4 nodes */}
            <div className="flex flex-col gap-4 lg:col-span-4">
              {rightNodes.map((node) => {
                const Icon = ICON_MAP[node.id] ?? Code2;
                const isActive = selectedId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setSelectedId(node.id)}
                    onClick={() => setSelectedId(node.id)}
                    className={`flex min-h-[72px] w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                      isActive
                        ? 'border-emerald-400/70 bg-emerald-950/45 shadow-[0_0_24px_-8px_rgba(16,185,129,0.5)]'
                        : 'border-emerald-500/15 bg-[#060d0a]/80 hover:border-emerald-400/40'
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                        isActive
                          ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                          : 'border-emerald-500/15 bg-zinc-950 text-zinc-400'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-display text-sm font-bold text-zinc-50 md:text-base">
                        {node.name}
                      </span>
                      <span className="block truncate font-mono text-[11px] text-zinc-400">
                        {node.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Balanced Leadership & Management 3-node strip */}
          <div className="mt-8 border-t border-emerald-500/15 pt-7">
            <p className="mb-4 font-mono text-xs text-emerald-400/85">
              Kepemimpinan &amp; Manajemen
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {leadershipNodes.map((node) => {
                const Icon = ICON_MAP[node.id] ?? Users;
                const isActive = selectedId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setSelectedId(node.id)}
                    onClick={() => setSelectedId(node.id)}
                    className={`flex min-h-[78px] w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                      isActive
                        ? 'border-emerald-400/70 bg-emerald-950/45 shadow-[0_0_24px_-8px_rgba(16,185,129,0.5)]'
                        : 'border-emerald-500/15 bg-[#060d0a]/80 hover:border-emerald-400/40'
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                        isActive
                          ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                          : 'border-emerald-500/15 bg-zinc-950 text-zinc-400'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-sm font-bold leading-snug text-zinc-50">
                        {node.name}
                      </span>
                      <span className="block truncate font-mono text-[11px] text-zinc-400">
                        {node.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected skill detail readout */}
          <div className="mt-7 flex flex-col gap-2 border-t border-emerald-500/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs text-emerald-400">
              {selectedNode.name}
              <span aria-hidden="true" className="mx-2 text-zinc-700">
                ·
              </span>
              <span className="text-zinc-400">{selectedNode.subtitle}</span>
            </p>
            <p className="max-w-xl text-sm text-zinc-300 sm:text-right">
              {selectedNode.focus}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
