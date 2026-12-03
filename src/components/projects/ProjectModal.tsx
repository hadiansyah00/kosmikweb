import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import type { Project } from '../../types';
import EditorialVisual from '../common/EditorialVisual';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-pop-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0b1222] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-6 py-5">
          <div>
            <p className="text-xs text-slate-400">
              <span className="text-sky-300">{project.category}</span>
              <span aria-hidden="true"> · </span>
              <span>{project.client}</span>
              <span aria-hidden="true"> · </span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </p>
            <h2
              id="project-modal-title"
              className="mt-1.5 font-display text-xl font-bold text-white"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau proyek"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition-colors hover:border-slate-500 hover:text-white shrink-0"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-800">
            <EditorialVisual
              src={project.coverImage}
              alt={project.title}
              variant={project.coverVariant}
              className="h-full w-full"
            />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-300">{project.summary}</p>

          <div className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-800 py-5 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="text-xs text-slate-400">{metric.label}</p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums text-white">
                  {metric.value}
                  {metric.unit && (
                    <span className="ml-1 text-xs font-normal text-slate-400">
                      {metric.unit}
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <h3 className="text-xs font-semibold text-slate-300">Tumpukan Teknologi</h3>
            <p className="mt-1.5 font-mono text-xs text-slate-400">
              {project.techStack.join(' · ')}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              Tutup
            </button>
            <Link
              to={`/projects/${project.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300"
            >
              <span>Buka Studi Kasus Lengkap</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
