import { useEffect, useState } from 'react';
import ProjectGrid from '../components/projects/ProjectGrid';
import { api } from '../services/api';
import type { Project } from '../types';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ProjectsPage() {
  usePageMeta({
    title: 'Portofolio Proyek',
    description:
      'Kumpulan studi kasus rekayasa AI & Machine Learning, aplikasi web performa tinggi, serta sistem informasi dan IoT Kosmika Labs.',
  });

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .getProjects()
      .then((data) => {
        if (active) setProjects(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#030712] pb-24 pt-28">
      <div className="mx-auto max-w-[1220px] px-6 lg:px-10">
        <header className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-sky-300">
            Portofolio Rekayasa
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Proyek &amp; Studi Kasus Sistem
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Eksplorasi implementasi nyata di bidang kecerdasan buatan, telemetri satelit dan IoT,
            serta platform web modern dengan metrik kinerja yang terukur.
          </p>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-[420px] rounded-xl border border-slate-800 bg-[#0b1222]"
              />
            ))}
          </div>
        ) : (
          <ProjectGrid projects={projects} showFilters />
        )}
      </div>
    </div>
  );
}
