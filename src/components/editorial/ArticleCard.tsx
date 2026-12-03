import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Article } from '../../types';
import { formatIndonesianDate } from '../../utils/editorial';
import EditorialVisual from '../common/EditorialVisual';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const href = `/${article.type === 'news' ? 'news' : 'education'}/${article.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b1222] transition-colors hover:border-slate-700">
      <Link
        to={href}
        className="block aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80"
      >
        <EditorialVisual
          src={article.coverImage}
          alt={article.title}
          variant={article.coverVariant}
          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
          <span className="text-sky-300">{article.category}</span>
          {article.level && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-violet-300">{article.level}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{formatIndonesianDate(article.publishedAt)}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{article.readTimeMinutes} mnt</span>
        </div>

        <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-white">
          <Link to={href} className="transition-colors hover:text-sky-300">
            {article.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
          {article.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs">
          <span className="text-slate-400">{article.author.name}</span>
          <Link
            to={href}
            className="inline-flex items-center gap-1 font-semibold text-sky-300 transition-colors hover:text-sky-200 whitespace-nowrap"
          >
            <span>Baca Selengkapnya</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
