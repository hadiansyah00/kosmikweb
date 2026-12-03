import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ArticleCard from '../components/editorial/ArticleCard';
import AdSenseSlot from '../components/editorial/AdSenseSlot';
import { api } from '../services/api';
import type { Article, EducationLevel } from '../types';
import { filterArticles } from '../utils/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

const LEVELS: Array<EducationLevel | 'Semua'> = ['Semua', 'Dasar', 'Menengah', 'Lanjutan'];

export default function EducationPage() {
  usePageMeta({
    title: 'Edukasi & Tutorial Coding',
    description:
      'Materi pembelajaran pemrograman Rust (Axum), arsitektur AI RAG, TypeScript, dan optimasi Three.js berbahasa Indonesia.',
  });

  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<EducationLevel | 'Semua'>('Semua');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .getArticles('education')
      .then((data) => {
        if (active) setArticles(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(
    () => filterArticles(articles, { level: selectedLevel, query }),
    [articles, selectedLevel, query]
  );

  return (
    <div className="min-h-screen bg-[#030712] pb-24 pt-28">
      <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
        <header className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-violet-300">
            Akademi Rekayasa Terbuka
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Edukasi &amp; Tutorial Pemrograman AI
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Panduan terstruktur dengan contoh kode Rust, TypeScript, dan grafika WebGL yang siap
            diterapkan langsung pada proyek produksi.
          </p>
        </header>

        <AdSenseSlot placement="header" slotId="edu-header-01" />

        {/* Level Filter & Search */}
        <div className="mb-10 flex flex-col gap-4 border-b border-slate-800/90 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter tingkat kesulitan materi"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#0b1222] p-1"
          >
            {LEVELS.map((level) => {
              const active = selectedLevel === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  aria-pressed={active}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-sky-400 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  {level === 'Semua' ? 'Semua Tingkat' : level}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="education-search" className="sr-only">
              Cari materi edukasi dan tutorial
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="education-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tutorial Rust, AI, Three.js..."
              className="w-full rounded-lg border border-slate-800 bg-[#0b1222] py-2.5 pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {[0, 1, 2].map((s) => (
              <div key={s} className="h-[390px] rounded-xl border border-slate-800 bg-[#0b1222]" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-[#090f1e] p-12 text-center">
            <p className="font-display text-lg font-semibold text-white">
              Materi edukasi yang sesuai belum ditemukan.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedLevel('Semua');
                setQuery('');
              }}
              className="mt-4 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-sky-300 hover:border-sky-400"
            >
              Atur Ulang Filter
            </button>
          </div>
        ) : (
          <div data-testid="education-list" className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {filtered.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
