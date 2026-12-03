import { useEffect, useState } from 'react';
import type { TocHeading } from '../../utils/editorial';

interface TableOfContentsProps {
  headings: TocHeading[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '');

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Daftar isi artikel"
      className="rounded-xl border border-slate-800/90 bg-[#090f1e] p-5"
    >
      <h2 className="font-display text-sm font-semibold text-white">Daftar Isi</h2>
      <ol className="mt-3.5 space-y-2.5">
        {headings.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`flex items-start gap-2.5 text-sm leading-snug transition-colors ${
                  isActive
                    ? 'font-medium text-sky-300'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <span className="font-mono text-xs tabular-nums text-slate-500 pt-0.5">
                  {item.index}.
                </span>
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
