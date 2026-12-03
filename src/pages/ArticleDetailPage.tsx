import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import EditorialVisual from '../components/common/EditorialVisual';
import TableOfContents from '../components/editorial/TableOfContents';
import AdSenseSlot from '../components/editorial/AdSenseSlot';
import CodeBlock from '../components/editorial/CodeBlock';
import { api } from '../services/api';
import type { Article, ArticleType } from '../types';
import { extractHeadings, formatIndonesianDate } from '../utils/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

interface ArticleDetailPageProps {
  articleType: ArticleType;
}

export default function ArticleDetailPage({ articleType }: ArticleDetailPageProps) {
  const { slug = '' } = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [related, setRelated] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([api.getArticleBySlug(slug, articleType), api.getArticles(articleType)])
      .then(([found, all]) => {
        if (!active) return;
        setArticle(found);
        setRelated(all.filter((a) => a.slug !== slug).slice(0, 2));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, articleType]);

  usePageMeta({
    title: article ? article.title : articleType === 'news' ? 'Berita Teknologi' : 'Edukasi',
    description:
      article?.excerpt ??
      'Publikasi editorial berita teknologi dan panduan pemrograman AI oleh Kosmika Labs.',
  });

  const headings = useMemo(() => (article ? extractHeadings(article) : []), [article]);
  const backPath = articleType === 'news' ? '/news' : '/education';
  const backLabel = articleType === 'news' ? 'Semua Berita Teknologi' : 'Semua Materi Edukasi';

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] pb-24 pt-28">
        <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
          <div className="h-10 w-80 rounded-lg bg-slate-900" />
          <div className="mt-6 h-[340px] rounded-2xl bg-slate-900" />
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-[#030712] pb-24 pt-32">
        <div className="mx-auto max-w-xl px-6 text-center">
          <h1 className="font-display text-2xl font-bold text-white">
            Artikel tidak ditemukan
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Halaman baca yang Anda tuju tidak tersedia atau tautannya telah diperbarui.
          </p>
          <Link
            to={backPath}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] pb-24 pt-28">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-10">
        <Link
          to={backPath}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-sky-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Primary Reading Column (Solid dark #030712, optimal 65-75ch measure) */}
          <article className="lg:col-span-8">
            <header>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                <span className="font-medium text-sky-300">{article.category}</span>
                {article.level && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-violet-300">Tingkat {article.level}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <time dateTime={article.publishedAt}>
                  {formatIndonesianDate(article.publishedAt)}
                </time>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {article.readTimeMinutes} menit baca
                </span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                {article.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                {article.excerpt}
              </p>

              <div className="mt-6 flex items-center justify-between border-y border-slate-800/90 py-3.5 text-sm">
                <div>
                  <span className="font-medium text-slate-100">{article.author.name}</span>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-400">{article.author.role}</span>
                </div>
              </div>
            </header>

            <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-800">
              <EditorialVisual
                src={article.coverImage}
                alt={article.title}
                variant={article.coverVariant}
                className="h-full w-full"
              />
            </div>

            {/* Mobile TOC */}
            <div className="mt-8 lg:hidden">
              <TableOfContents headings={headings} />
            </div>

            <div className="mt-10 max-w-[70ch] space-y-10 text-base leading-[1.78] text-slate-200">
              {article.sections.map((section, idx) => (
                <div key={section.id}>
                  <section id={section.id} className="scroll-mt-24">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                      {section.heading}
                    </h2>

                    <div className="mt-4 space-y-4 text-slate-300">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {section.codeBlock && (
                      <CodeBlock
                        language={section.codeBlock.language}
                        filename={section.codeBlock.filename}
                        code={section.codeBlock.code}
                      />
                    )}

                    {section.keyTakeaway && (
                      <div className="mt-6 rounded-xl border border-slate-800 bg-[#0b1222] p-5">
                        <p className="text-xs font-semibold text-sky-300">Poin Kunci</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                          {section.keyTakeaway}
                        </p>
                      </div>
                    )}
                  </section>

                  {/* Non-intrusive In-Article AdSense Slot after first section */}
                  {idx === 0 && (
                    <div className="mt-8">
                      <AdSenseSlot
                        placement="in-article"
                        slotId={`${article.type}-inarticle-01`}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Related Readings */}
            {related.length > 0 && (
              <section className="mt-16 border-t border-slate-800 pt-10">
                <h2 className="font-display text-xl font-bold text-white">
                  Bacaan Terkait Lainnya
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      to={`/${item.type === 'news' ? 'news' : 'education'}/${item.slug}`}
                      className="rounded-xl border border-slate-800 bg-[#0b1222] p-5 transition-colors hover:border-slate-700"
                    >
                      <p className="text-xs text-sky-300">
                        {item.category} · {item.readTimeMinutes} mnt
                      </p>
                      <h3 className="mt-2 font-display text-base font-semibold leading-snug text-white">
                        {item.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Sticky Sidebar: Automatic Table of Contents + Sidebar AdSense */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24 space-y-6">
              <TableOfContents headings={headings} />
              <AdSenseSlot placement="sidebar" slotId={`${article.type}-sidebar-01`} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
