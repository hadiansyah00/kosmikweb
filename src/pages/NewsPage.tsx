import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ArticleCard from '../components/editorial/ArticleCard';
import AdSenseSlot from '../components/editorial/AdSenseSlot';
import { api } from '../services/api';
import type { Article } from '../types';
import { filterArticles } from '../utils/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NewsPage() {
  usePageMeta({
    title: 'Berita Teknologi',
    description:
      'Berita dan analisis mendalam mengenai kecerdasan buatan, komputasi kuantum, teknologi antariksa, serta infrastruktur pusat data modern.',
  });

  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .getArticles('news')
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

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['Semua', ...unique];
  }, [articles]);

  const filtered = useMemo(
    () => filterArticles(articles, { category: selectedCategory, query }),
    [articles, selectedCategory, query]
  );

  return (
    <div className="min-h-screen bg-[#030712] pb-24 pt-28">
      <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
        <header className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-sky-300">
            Redaksi Sains &amp; Teknologi
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Berita Teknologi Terkini
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Liputan terverifikasi mengenai perkembangan kecerdasan buatan, komputasi kuantum,
            satelit observasi, dan rekayasa infrastruktur digital.
          </p>
        </header>

        <AdSenseSlot placement="header" slotId="news-header-01" />

        {/* Search & Category Filter */}
        <div className="mb-10 flex flex-col gap-4 border-b border-slate-800/90 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter kategori berita"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#0b1222] p-1"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-sky-400 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="news-search" className="sr-only">
              Cari berita teknologi
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="news-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari topik berita..."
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
              Berita yang dicari tidak ditemukan.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setQuery('');
              }}
              className="mt-4 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-sky-300 hover:border-sky-400"
            >
              Tampilkan Semua Berita
            </button>
          </div>
        ) : (
          <div data-testid="news-list" className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {filtered.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
