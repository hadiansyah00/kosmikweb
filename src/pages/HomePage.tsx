import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import GalaxyParallaxHero from '../components/three/GalaxyParallaxHero';
import KineticMarquee from '../components/creative/KineticMarquee';
import RevealSection from '../components/creative/RevealSection';
import SpotlightCard from '../components/creative/SpotlightCard';
import ProjectGrid from '../components/projects/ProjectGrid';
import ArticleCard from '../components/editorial/ArticleCard';
import { api } from '../services/api';
import type { Article, Project } from '../types';
import { usePageMeta } from '../hooks/usePageMeta';

const CAPABILITIES = [
  {
    index: '01',
    discipline: 'AI & Geospasial',
    title: 'Kecerdasan Buatan & Visi Orbital',
    description:
      'Merancang pipeline inferensi visi komputer, sistem RAG on-premise berakurasi sitasi tinggi, dan pemrosesan citra geospasial berlatensi rendah.',
    proof: '96.4% akurasi F1 pada 4.2 TB citra harian',
  },
  {
    index: '02',
    discipline: 'Backend & Telemetri',
    title: 'Sistem Kritis Rust & Telemetri IoT',
    description:
      'Membangun layanan backend Axum aman memori dan jaringan sensor berfrekuensi tinggi yang memangkas beban energi pusat data dan infrastruktur.',
    proof: '28.6% penghematan daya pendinginan terukur',
  },
  {
    index: '03',
    discipline: 'Visual & Publikasi',
    title: 'Antarmuka Kreatif & Edukasi Terbuka',
    description:
      'Menggabungkan grafika WebGL 3D, tipografi kinetik, serta liputan mendalam Rust, TypeScript, dan AI berbahasa Indonesia untuk komunitas insinyur.',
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

      {/* Kinetic Editorial Ticker Ribbon */}
      <KineticMarquee />

      {/* Capabilities & Quantitative Proof */}
      <section
        aria-labelledby="capabilities-heading"
        className="relative bg-[#030712] py-24"
      >
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
          <RevealSection className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-[0.2em] text-amber-300/90 uppercase">
                Fokus Rekayasa &amp; Visual Kreatif
              </p>
              <h2
                id="capabilities-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Menjembatani riset sistem mendalam dengan pengalaman visual berpresisi tinggi.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Setiap produk dirancang dari arsitektur data hingga detail gerak mikro agar terasa
              hidup, cepat, dan mudah dipahami.
            </p>
          </RevealSection>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAPABILITIES.map((item, idx) => (
              <RevealSection key={item.index} delay={idx * 0.08}>
                <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#080d1a]/85 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/25">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-3xl font-bold tracking-tight text-amber-300/90">
                        {item.index}
                      </span>
                      <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                        {item.discipline}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                  <p className="relative z-10 mt-7 border-t border-white/[0.07] pt-4 font-mono text-xs tabular-nums text-amber-100/85">
                    {item.proof}
                  </p>
                </SpotlightCard>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section
        aria-labelledby="featured-projects-heading"
        className="border-t border-white/[0.06] bg-[#050916] py-24"
      >
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
          <RevealSection className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-amber-300/90 uppercase">
                Portofolio Terpilih
              </p>
              <h2
                id="featured-projects-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Studi Kasus Rekayasa Unggulan
              </h2>
            </div>

            <Link
              to="/projects"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-amber-200 transition-colors hover:text-amber-100 whitespace-nowrap"
            >
              <span>Lihat Semua Proyek</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </RevealSection>

          {loading ? (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-[420px] animate-pulse rounded-2xl border border-white/[0.06] bg-[#080d1a]"
                />
              ))}
            </div>
          ) : (
            <RevealSection delay={0.08}>
              <ProjectGrid projects={projects} showFilters={false} />
            </RevealSection>
          )}
        </div>
      </section>

      {/* Latest Tech News — Solid Editorial Surface Separated from 3D Canvas */}
      <section
        aria-labelledby="latest-news-heading"
        className="border-t border-white/[0.06] bg-[#030712] py-24"
      >
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
          <RevealSection className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-amber-300/90 uppercase">
                Meja Redaksi · Berita Teknologi
              </p>
              <h2
                id="latest-news-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Liputan Terbaru AI, Antariksa &amp; Infrastruktur
              </h2>
            </div>

            <Link
              to="/news"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-amber-200 transition-colors hover:text-amber-100 whitespace-nowrap"
            >
              <span>Indeks Berita</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {news.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Latest Coding & AI Education Section */}
      <section
        aria-labelledby="latest-education-heading"
        className="border-t border-white/[0.06] bg-[#050916] py-24"
      >
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
          <RevealSection className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-sky-300/90 uppercase">
                Pusat Edukasi &amp; Tutorial
              </p>
              <h2
                id="latest-education-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Panduan Teknis Rust, AI, dan Grafika Web
              </h2>
            </div>

            <Link
              to="/education"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-amber-200 transition-colors hover:text-amber-100 whitespace-nowrap"
            >
              <span>Semua Materi Edukasi</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {education.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Atmospheric Conversion / Contact Banner */}
      <section className="border-t border-white/[0.06] bg-[#030712] py-24">
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
          <RevealSection>
            <SpotlightCard className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-br from-[#0b1124] via-[#090d1b] to-[#140e1d] p-8 sm:p-14">
              {/* Subtle rotating orbital rings backdrop */}
              <svg
                viewBox="0 0 400 400"
                aria-hidden="true"
                className="animate-slow-orbit pointer-events-none absolute -right-24 -top-24 h-80 w-80 opacity-25 sm:h-96 sm:w-96"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="160"
                  fill="none"
                  stroke="rgba(251, 191, 36, 0.35)"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="110"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.3)"
                  strokeWidth="1"
                />
                <circle cx="360" cy="200" r="4" fill="#fcd34d" />
              </svg>

              <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <p className="font-mono text-xs tracking-[0.2em] text-amber-300/90 uppercase">
                    Kolaborasi Studio
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Siap mendiskusikan arsitektur AI atau antarmuka visual Anda?
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Jadwalkan sesi evaluasi teknis bersama tim insinyur dan desainer kami untuk
                    memetakan kebutuhan data, kinerja backend Rust, maupun pengalaman frontend
                    interaktif.
                  </p>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_rgba(251,191,36,0.22)] transition-all duration-150 hover:scale-[1.02] hover:bg-amber-200 active:scale-95 whitespace-nowrap shrink-0"
                >
                  <span>Mulai Diskusi Teknis</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
