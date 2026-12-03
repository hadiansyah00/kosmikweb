import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Article } from '../../types';
import { formatIndonesianDate } from '../../utils/editorial';
import EditorialVisual from '../common/EditorialVisual';
import SpotlightCard from '../creative/SpotlightCard';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const href = `/${article.type === 'news' ? 'news' : 'education'}/${article.slug}`;

  return (
    <SpotlightCard className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#080d1a]/90 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/25 hover:shadow-[0_18px_42px_rgba(3,7,18,0.55)]">
      <article className="relative z-10 flex flex-1 flex-col">
        <Link
          to={href}
          className="relative block aspect-[4/3] w-full overflow-hidden border-b border-white/[0.06]"
        >
          <EditorialVisual
            src={article.coverImage}
            alt={article.title}
            variant={article.coverVariant}
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d1a]/75 via-transparent to-transparent opacity-55 transition-opacity duration-300 group-hover:opacity-30"
          />
        </Link>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-slate-400">
            <span className="font-medium text-amber-200/90">{article.category}</span>
            {article.level && (
              <span className="inline-flex items-center gap-1.5 text-sky-300">
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>{article.level}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{formatIndonesianDate(article.publishedAt)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{article.readTimeMinutes} mnt</span>
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight leading-snug text-white">
            <Link to={href} className="transition-colors hover:text-amber-200">
              {article.title}
            </Link>
          </h3>

          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
            {article.excerpt}
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs">
            <span className="text-slate-400">{article.author.name}</span>
            <Link
              to={href}
              className="inline-flex items-center gap-1 font-semibold text-amber-200 transition-colors hover:text-amber-100 whitespace-nowrap"
            >
              <span>Baca Selengkapnya</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
