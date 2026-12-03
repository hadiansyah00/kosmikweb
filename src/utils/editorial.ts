import type {
  Article,
  ContactPayload,
  EducationLevel,
  Project,
  ProjectCategory,
  ValidationErrors,
} from '../types';

export interface TocHeading {
  id: string;
  label: string;
  index: string;
}

export function extractHeadings(article: Article): TocHeading[] {
  return article.sections.map((section, idx) => ({
    id: section.id,
    label: section.heading,
    index: String(idx + 1).padStart(2, '0'),
  }));
}

export function filterProjects(
  projects: Project[],
  category: ProjectCategory,
  query = ''
): Project[] {
  const normalizedQuery = query.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory = category === 'Semua' || project.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.summary.toLowerCase().includes(normalizedQuery) ||
      project.techStack.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });
}

export function filterArticles(
  articles: Article[],
  options: {
    category?: string;
    level?: EducationLevel | 'Semua';
    query?: string;
  }
): Article[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const category = options.category ?? 'Semua';
  const level = options.level ?? 'Semua';

  return articles.filter((article) => {
    if (category !== 'Semua' && article.category !== category) return false;
    if (level !== 'Semua' && article.level !== level) return false;
    if (!normalizedQuery) return true;

    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function formatIndonesianDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  return `${parsed.getUTCDate()} ${months[parsed.getUTCMonth()]} ${parsed.getUTCFullYear()}`;
}

export function validateContactPayload(payload: ContactPayload): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Nama lengkap wajib diisi minimal 2 karakter.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!payload.email.trim()) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!emailPattern.test(payload.email.trim())) {
    errors.email = 'Masukkan format alamat email yang valid (contoh: nama@perusahaan.id).';
  }

  if (!payload.organization.trim()) {
    errors.organization = 'Nama perusahaan, instansi, atau institusi wajib diisi.';
  }

  if (!payload.message.trim() || payload.message.trim().length < 15) {
    errors.message = 'Ringkasan pesan minimal 15 karakter agar tim kami dapat memahami kebutuhan Anda.';
  }

  return errors;
}
