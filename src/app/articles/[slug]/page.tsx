import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, MessageCircle, Calculator } from "lucide-react";
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { getWhatsAppUrl } from "@/config/site";
import { ArticleSchema } from "@/components/seo/ArticleSchema";
import { pageMetadata } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/articles/${article.slug}`,
    publishedTime: article.datePublished,
  });
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const waUrl = getWhatsAppUrl(
    `Hello MANE, I just read "${article.title}" on your website and I'd like to book an inspection.`
  );

  return (
    <article className="bg-white">
      <ArticleSchema article={article} />
      {/* Article Header */}
      <header className="bg-brand-charcoal py-14 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-300 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to all articles
          </Link>

          <div className="mt-5 flex items-center gap-3 text-xs">
            <span className="rounded-full bg-brand-red px-3 py-1 font-semibold text-white">
              {article.category}
            </span>
            <span className="flex items-center gap-1 text-gray-300">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
            <span className="text-gray-400">• {article.publishedAt}</span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-base text-gray-300">{article.excerpt}</p>
        </div>
      </header>

      {/* Article Body */}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold text-brand-charcoal">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-brand-slate">
                {section.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
          <h3 className="text-lg font-bold text-brand-charcoal">
            Need a technician to take a look?
          </h3>
          <p className="mt-1.5 text-sm text-brand-slate">
            Get a quick pre-visit estimate or message our Yaba workshop directly on WhatsApp.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-hover"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white px-5 py-2.5 text-sm font-semibold text-brand-charcoal transition hover:bg-gray-50"
            >
              <Calculator className="h-4 w-4 text-brand-red" />
              Pre-Visit Estimate
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
