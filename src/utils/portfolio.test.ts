import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatProjectIndex,
  filterProjectsByCategory,
  formatProjectCountLabel,
  formatContactActionLabel,
  calculateScrollProgress,
  getActiveSectionId,
  interpolateCounterValue,
} from './portfolio';
import { SELECTED_WORKS, CONTACT_SLOTS } from '../data/portfolioData';

test('formatProjectIndex pads single digits cleanly', () => {
  assert.equal(formatProjectIndex(1), '01');
  assert.equal(formatProjectIndex(2), '02');
  assert.equal(formatProjectIndex(10), '10');
  assert.equal(formatProjectIndex(-3), '00');
});

test('filterProjectsByCategory returns expected selected works', () => {
  assert.equal(filterProjectsByCategory(SELECTED_WORKS, 'all').length, 3);
  const webApps = filterProjectsByCategory(SELECTED_WORKS, 'web-app');
  assert.equal(webApps.length, 2);
  assert.deepEqual(
    webApps.map((p) => p.id),
    ['bozzz-heritage', 'bs-nyantik-web']
  );

  const dataProjects = filterProjectsByCategory(SELECTED_WORKS, 'data');
  assert.equal(dataProjects.length, 1);
  assert.equal(dataProjects[0].id, 'analisis-tryout-skd');
});

test('formatProjectCountLabel uses editorial two-digit formatting', () => {
  assert.equal(formatProjectCountLabel(3), '03 proyek');
  assert.equal(formatProjectCountLabel(1), '01 proyek');
});

test('formatContactActionLabel distinguishes live vs placeholder slots', () => {
  const github = CONTACT_SLOTS.find((s) => s.id === 'github')!;
  const email = CONTACT_SLOTS.find((s) => s.id === 'email')!;
  assert.equal(formatContactActionLabel(github), 'Kunjungi profil');
  assert.equal(formatContactActionLabel(email), 'Kunjungi profil');
  assert.equal(
    formatContactActionLabel({
      id: 'email',
      label: 'Email',
      value: 'placeholder',
      isPlaceholder: true,
      copyHint: 'Salin',
      templateToCopy: '',
    }),
    'Slot siap diisi'
  );
});

test('calculateScrollProgress clamps safely between 0 and 1', () => {
  assert.equal(calculateScrollProgress(0, 1000, 1000), 0);
  assert.equal(calculateScrollProgress(-50, 2000, 1000), 0);
  assert.equal(calculateScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(calculateScrollProgress(1500, 2000, 1000), 1);
});

test('getActiveSectionId resolves current scrolled section', () => {
  const sections = [
    { id: 'hero', top: 0 },
    { id: 'about', top: 720 },
    { id: 'skills', top: 1450 },
    { id: 'projects', top: 2150 },
    { id: 'contact', top: 3200 },
  ];
  assert.equal(getActiveSectionId(sections, 0), 'hero');
  assert.equal(getActiveSectionId(sections, 650), 'about');
  assert.equal(getActiveSectionId(sections, 1500), 'skills');
  assert.equal(getActiveSectionId(sections, 3500), 'contact');
  assert.equal(getActiveSectionId(sections, 2500, 140, true), 'contact');
  assert.equal(getActiveSectionId([], 100), '');
});

test('interpolateCounterValue applies cubic ease-out and clamps progress', () => {
  assert.equal(interpolateCounterValue(0, 100, -0.5), 0);
  assert.equal(interpolateCounterValue(0, 100, 0), 0);
  assert.equal(interpolateCounterValue(0, 100, 0.5), 88);
  assert.equal(interpolateCounterValue(0, 100, 1), 100);
  assert.equal(interpolateCounterValue(0, 100, 2), 100);
  assert.equal(interpolateCounterValue(2020, 2026, 0), 2020);
  assert.equal(interpolateCounterValue(2020, 2026, 1), 2026);
  assert.equal(interpolateCounterValue(0, 3, 1), 3);
});
