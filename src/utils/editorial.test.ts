import test from 'node:test';
import assert from 'node:assert/strict';
import { MOCK_ARTICLES } from '../data/articles';
import { MOCK_PROJECTS } from '../data/projects';
import {
  extractHeadings,
  filterArticles,
  filterProjects,
  formatIndonesianDate,
  validateContactPayload,
} from './editorial';

test('filterProjects filters accurately by category and search query', () => {
  const aiProjects = filterProjects(MOCK_PROJECTS, 'AI & Machine Learning');
  assert.ok(aiProjects.length >= 2);
  assert.ok(aiProjects.every((p) => p.category === 'AI & Machine Learning'));

  const rustSearch = filterProjects(MOCK_PROJECTS, 'Semua', 'rust');
  assert.ok(rustSearch.length >= 3);

  const emptyResult = filterProjects(MOCK_PROJECTS, 'Aplikasi Web', 'nonexistent-xyz');
  assert.equal(emptyResult.length, 0);
});

test('filterArticles supports category, level, and query filtering', () => {
  const newsOnly = MOCK_ARTICLES.filter((a) => a.type === 'news');
  const eduOnly = MOCK_ARTICLES.filter((a) => a.type === 'education');

  assert.ok(newsOnly.length >= 3);
  assert.ok(eduOnly.length >= 3);

  const quantum = filterArticles(newsOnly, { query: 'kuantum' });
  assert.equal(quantum.length, 1);
  assert.equal(quantum[0].slug, 'komputasi-kuantum-koreksi-galat-2026');

  const advancedEdu = filterArticles(eduOnly, { level: 'Lanjutan' });
  assert.equal(advancedEdu.length, 1);
  assert.equal(advancedEdu[0].slug, 'arsitektur-rag-ai-produksi-typescript');
});

test('extractHeadings builds numbered TOC entries matching article sections', () => {
  const article = MOCK_ARTICLES[0];
  const toc = extractHeadings(article);
  assert.equal(toc.length, article.sections.length);
  assert.equal(toc[0].index, '01');
  assert.equal(toc[0].id, article.sections[0].id);
});

test('formatIndonesianDate formats ISO dates cleanly', () => {
  assert.equal(formatIndonesianDate('2026-11-28'), '28 November 2026');
});

test('validateContactPayload rejects invalid inputs and accepts valid submissions', () => {
  const invalidErrors = validateContactPayload({
    name: 'A',
    email: 'bukan-email',
    organization: '',
    topic: 'Konsultasi Proyek AI',
    message: 'Pendek',
  });

  assert.ok(invalidErrors.name);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.organization);
  assert.ok(invalidErrors.message);

  const validErrors = validateContactPayload({
    name: 'Dian Pratama',
    email: 'dian@institusi.id',
    organization: 'PT Energi Nusantara',
    topic: 'Konsultasi Proyek AI',
    message: 'Kami ingin mendiskusikan integrasi pipeline visi komputer satelit untuk pemantauan aset.',
  });

  assert.deepEqual(validErrors, {});
});
