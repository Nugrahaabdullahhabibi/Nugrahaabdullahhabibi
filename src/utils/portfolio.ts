import type {
  PortfolioItem,
  ProjectCategory,
  ContactSlot,
} from '../data/portfolioData';

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'web-app', label: 'Web App & PWA' },
  { id: 'data', label: 'Data & Analitik' },
];

export function formatProjectIndex(index: number): string {
  const safe = Math.max(0, Math.floor(index));
  return String(safe).padStart(2, '0');
}

export function filterProjectsByCategory(
  projects: PortfolioItem[],
  category: ProjectCategory
): PortfolioItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((item) => item.category === category);
}

export function formatProjectCountLabel(count: number): string {
  return `${formatProjectIndex(count)} proyek`;
}

export function formatContactActionLabel(slot: ContactSlot): string {
  if (slot.isPlaceholder) {
    return 'Slot siap diisi';
  }
  return 'Kunjungi profil';
}

export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScrollable = scrollHeight - clientHeight;
  if (maxScrollable <= 0) {
    return 0;
  }
  const ratio = scrollY / maxScrollable;
  return Math.min(1, Math.max(0, ratio));
}

export function getActiveSectionId(
  sectionTops: { id: string; top: number }[],
  currentScrollY: number,
  offset = 140,
  isAtBottom = false
): string {
  if (sectionTops.length === 0) {
    return '';
  }
  if (isAtBottom) {
    return sectionTops[sectionTops.length - 1].id;
  }
  const cursor = currentScrollY + offset;
  let active = sectionTops[0].id;
  for (const section of sectionTops) {
    if (section.top <= cursor) {
      active = section.id;
    }
  }
  return active;
}

export function interpolateCounterValue(
  start: number,
  target: number,
  progress: number
): number {
  const t = Math.min(1, Math.max(0, progress));
  const eased = 1 - Math.pow(1 - t, 3);
  return Math.round(start + (target - start) * eased);
}
