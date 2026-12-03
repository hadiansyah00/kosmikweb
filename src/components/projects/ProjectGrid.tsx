import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Eye, Search } from 'lucide-react';
import type { Project, ProjectCategory } from '../../types';
import { filterProjects } from '../../utils/editorial';
import EditorialVisual from '../common/EditorialVisual';
import SpotlightCard from '../creative/SpotlightCard';
import ProjectModal from './ProjectModal';

interface ProjectGridProps {
  projects: Project[];
  showFilters?: boolean;
}

const CATEGORIES: ProjectCategory[] = [
  'Semua',
  'AI & Machine Learning',
  'Aplikasi Web',
  'Sistem Informasi & IoT',
];

export default function ProjectGrid({ projects, showFilters = true }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  const filtered = useMemo(
    () => filterProjects(projects, selectedCategory, searchQuery),
    [projects, selectedCategory, searchQuery]
  );

  return (
    <div>
      {showFilters && (
        <div className="mb-10 flex flex-col gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.06] bg-[#080d1a] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active ? 'text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-amber-300"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              Cari proyek berdasarkan judul atau teknologi
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari proyek atau teknologi..."
              className="w-full rounded-xl border border-slate-800 bg-[#080d1a] py-2.5 pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-amber-300/70 focus:outline-none"
            />
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#080d1a] p-12 text-center">
          <p className="font-display text-lg font-semibold text-white">
            Tidak ada proyek yang cocok dengan kriteria pencarian.
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Coba ubah kategori atau hapus kata kunci pencarian untuk melihat seluruh portofolio.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Semua');
              setSearchQuery('');
            }}
            className="mt-5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-amber-200 transition-all duration-150 hover:border-amber-300/70 hover:text-amber-100 active:scale-95"
          >
            Atur Ulang Filter
          </button>
        </div>
      ) : (
        <div
          data-testid="project-grid"
          className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project) => (
            <SpotlightCard
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#080d1a]/90 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300/25 hover:shadow-[0_20px_50px_rgba(3,7,18,0.65)]"
            >
              <article className="relative z-10 flex flex-1 flex-col">
                <Link
                  to={`/projects/${project.slug}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden border-b border-white/[0.06]"
                >
                  <EditorialVisual
                    src={project.coverImage}
                    alt={project.title}
                    variant={project.coverVariant}
                    className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d1a]/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-35"
                  />
                  <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#050814]/75 px-2.5 py-1 font-mono text-[10px] tracking-wider text-amber-200 uppercase opacity-0 backdrop-blur-md transition-all duration-200 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
                    <span>Eksplorasi</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-medium text-amber-200/90">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight leading-snug text-white">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors hover:text-amber-200"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {/* Key Outcome Metric Strip */}
                  {project.metrics[0] && (
                    <div className="mt-5 border-t border-white/[0.07] pt-4">
                      <p className="text-xs text-slate-400">{project.metrics[0].label}</p>
                      <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-white">
                        {project.metrics[0].value}
                        {project.metrics[0].unit && (
                          <span className="ml-1 text-xs font-normal text-slate-400">
                            {project.metrics[0].unit}
                          </span>
                        )}
                      </p>
                    </div>
                  )}

                  <p className="mt-4 font-mono text-[11px] text-slate-500">
                    {project.techStack.slice(0, 4).join(' / ')}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      aria-label={`Pratinjau cepat ${project.title}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-all duration-150 hover:text-amber-200 active:scale-95 whitespace-nowrap"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pratinjau Cepat</span>
                    </button>

                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-200 transition-all duration-150 hover:text-amber-100 active:scale-95 whitespace-nowrap"
                    >
                      <span>Studi Kasus</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      )}

      <ProjectModal project={previewProject} onClose={() => setPreviewProject(null)} />
    </div>
  );
}
