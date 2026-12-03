import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import EditorialVisual from '../components/common/EditorialVisual';
import { api } from '../services/api';
import type { Project } from '../types';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [related, setRelated] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([api.getProjectBySlug(slug), api.getProjects()])
      .then(([found, all]) => {
        if (!active) return;
        setProject(found);
        setRelated(all.filter((p) => p.slug !== slug).slice(0, 2));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  usePageMeta({
    title: project ? project.title : 'Detail Proyek',
    description:
      project?.summary ??
      'Studi kasus rekayasa teknologi dan kecerdasan buatan oleh Kosmika Labs.',
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] pb-24 pt-28">
        <div className="mx-auto max-w-[960px] px-6">
          <div className="h-10 w-64 rounded-lg bg-slate-900" />
          <div className="mt-6 h-[380px] rounded-2xl bg-slate-900" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#030712] pb-24 pt-32">
        <div className="mx-auto max-w-xl px-6 text-center">
          <h1 className="font-display text-2xl font-bold text-white">
            Studi kasus tidak ditemukan
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Tautan proyek yang Anda buka mungkin telah berpindah atau tidak tersedia.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Daftar Proyek</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-[#030712] pb-24 pt-28">
      <div className="mx-auto max-w-[980px] px-6 lg:px-10">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-sky-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Semua Proyek</span>
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="text-sky-300">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            {project.summary}
          </p>
        </header>

        <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-800">
          <EditorialVisual
            src={project.coverImage}
            alt={project.title}
            variant={project.coverVariant}
            className="h-full w-full"
          />
        </div>

        {/* Quantified Outcomes */}
        <section
          aria-label="Metrik hasil proyek"
          className="mt-10 grid grid-cols-1 gap-6 border-y border-slate-800 py-8 sm:grid-cols-3"
        >
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-xs text-slate-400">{metric.label}</p>
              <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
                {metric.value}
                {metric.unit && (
                  <span className="ml-1.5 text-sm font-normal text-slate-400">
                    {metric.unit}
                  </span>
                )}
              </p>
            </div>
          ))}
        </section>

        {/* Challenge & Solution */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              01. Tantangan Teknis
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
              {project.challenge}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              02. Solusi Arsitektur
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
              {project.solution}
            </p>
          </section>
        </div>

        {/* Key Architecture Notes */}
        <section className="mt-12 rounded-2xl border border-slate-800 bg-[#0b1222] p-7 sm:p-8">
          <h2 className="font-display text-lg font-semibold text-white">
            Rincian Implementasi Utama
          </h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
            {project.architectureNotes.map((note, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="font-mono text-xs text-sky-400 pt-1">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ol>

          <div className="mt-6 border-t border-slate-800 pt-5">
            <h3 className="text-xs font-semibold text-slate-400">Teknologi yang Digunakan</h3>
            <p className="mt-2 font-mono text-sm text-sky-300">
              {project.techStack.join(' · ')}
            </p>
          </div>
        </section>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-slate-800 pt-12">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white">
                Studi Kasus Lainnya
              </h2>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-sky-200"
              >
                <span>Diskusikan Proyek Serupa</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/projects/${item.slug}`}
                  className="rounded-xl border border-slate-800 bg-[#0b1222] p-5 transition-colors hover:border-slate-700"
                >
                  <p className="text-xs text-sky-300">
                    {item.category} · {item.year}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-400">{item.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
