import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import GalaxyParallaxHero from '../components/three/GalaxyParallaxHero';
import ProjectGrid from '../components/projects/ProjectGrid';
import ArticleCard from '../components/editorial/ArticleCard';
import { api } from '../services/api';
import type { Article, Project } from '../types';
import { usePageMeta } from '../hooks/usePageMeta';

const CAPABILITIES = [
  {
    index: '01.',
    title: 'Kecerdasan Buatan & Visi Orbital',
    description:
      'Merancang pipeline inferensi visi komputer, sistem RAG on-premise berakurasi sitasi tinggi, dan pemrosesan citra geospasial berlatensi rendah.',
    proof: '96.4% akurasi F1 pada 4.2 TB citra harian',
  },
  {
    index: '02.',
    title: 'Sistem Kritis Rust & Telemetri IoT',
    description:
      'Membangun layanan backend Axum aman memori dan jaringan sensor berfrekuensi tinggi yang memangkas beban energi pusat data dan infrastruktur.',
    proof: '28.6% penghematan daya pendinginan terukur',
  },
  {
    index: '03.',
    title: 'Editorial Teknologi & Edukasi Terbuka',
    description:
      'Menerbitkan liputan mendalam riset komputasi modern serta panduan pemrograman Rust, TypeScript, dan AI berbahasa Indonesia untuk komunitas insinyur.',
    proof: 'Skor performa mobile 98/100 · CLS 0.01',
  },
];

export default function HomePage() {
  usePageMeta({
    title: 'Kosmika Labs — Rekayasa AI & Portal Teknologi',
    description:
      'Studio rekayasa kecerdasan buatan, sistem orbital, portofolio teknologi modern, serta portal berita dan edukasi pemrograman berbahasa Indonesia.',
  });

  const [projects, setProjects] = useState<Project[]>([]);
  const [news, setNews] = useState<Article[]>([]);
  const [education, setEducation] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      api.getProjects(),
      api.getArticles('news'),
      api.getArticles('education'),
    ])
      .then(([projData, newsData, eduData]) => {
        if (!active) return;
        setProjects(projData.filter((p) => p.featured).slice(0, 3));
        setNews(newsData.slice(0, 3));
        setEducation(eduData.slice(0, 3));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bg-[#030712]">
      {/* Multi-Layer Editorial 3D Parallax Hero */}
      <GalaxyParallaxHero />

      {/* Capabilities & Quantitative Proof */}
      <section
        aria-labelledby="capabilities-heading"
        className="border-t border-slate-800/80 bg-[#030712] py-20"
      >
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-sky-300">
              Fokus Rekayasa &amp; Publikasi
            </p>
            <h2
              id="capabilities-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Menjembatani riset sistem mendalam dengan keandalan produksi.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-800/80 pt-10 md:grid-cols-3">
            {CAPABILITIES.map((item) => (
              <div key={item.index} className="flex flex-col justify-between">
                <div>
                  <span className="font-mono text-sm font-medium text-sky-400">
                    {item.index}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-slate-800/70 pt-3.5 font-mono text-xs tabular-nums text-slate-300">
                  {item.proof}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section
        aria-labelledby="featured-projects-heading"
        className="border-t border-slate-800/80 bg-[#050a16] py-20"
      >
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-sky-300">
                Portofolio Terpilih
              </p>
              <h2
                id="featured-projects-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Studi Kasus Rekayasa Unggulan
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-colors hover:text-sky-200 whitespace-nowrap"
            >
              <span>Lihat Semua Proyek</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-[420px] rounded-xl border border-slate-800 bg-[#0b1222]"
                />
              ))}
            </div>
          ) : (
            <ProjectGrid projects={projects} showFilters={false} />
          )}
        </div>
      </section>

      {/* Latest Tech News — Solid Editorial Surface Separated from 3D Canvas */}
      <section
        aria-labelledby="latest-news-heading"
        className="border-t border-slate-800/80 bg-[#030712] py-20"
      >
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-sky-300">
                Meja Redaksi · Berita Teknologi
              </p>
              <h2
                id="latest-news-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Liputan Terbaru AI, Antariksa &amp; Infrastruktur
              </h2>
            </div>

            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-colors hover:text-sky-200 whitespace-nowrap"
            >
              <span>Indeks Berita</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {news.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Coding & AI Education Section */}
      <section
        aria-labelledby="latest-education-heading"
        className="border-t border-slate-800/80 bg-[#050a16] py-20"
      >
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-violet-300">
                Pusat Edukasi &amp; Tutorial
              </p>
              <h2
                id="latest-education-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Panduan Teknis Rust, AI, dan Grafika Web
              </h2>
            </div>

            <Link
              to="/education"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-colors hover:text-sky-200 whitespace-nowrap"
            >
              <span>Semua Materi Edukasi</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {education.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Conversion / Contact Banner */}
      <section className="border-t border-slate-800/80 bg-[#030712] py-20">
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-slate-800 bg-[#0b1222] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Siap mendiskusikan arsitektur AI atau sistem kritis Anda?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Jadwalkan sesi evaluasi teknis bersama tim insinyur kami untuk memetakan kebutuhan
                data, kinerja backend Rust, maupun integrasi kecerdasan buatan.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 whitespace-nowrap shrink-0"
            >
              <span>Mulai Diskusi Teknis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
