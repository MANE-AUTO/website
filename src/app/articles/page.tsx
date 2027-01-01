import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Auto Care Guides & Workshop News",
  description:
    "Practical car maintenance guides, Lagos driving tips, corporate fleet checklists, and news from Musibau Azeez Nigeria Enterprises in Yaba, Lagos.",
  path: "/articles",
});

export default function ArticlesPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-charcoal py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-red-light uppercase">
            <BookOpen className="h-4 w-4" />
            News & Maintenance Guides
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Lagos Auto Care & Fleet Insights
          </h1>
          <p className="mt-3 max-w-2xl text-gray-300">
            Straightforward technical advice from our Yaba workshop to help you prevent breakdowns, spot early warning signs, and keep your vehicles running reliably.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-xl border border-brand-border bg-white p-6 transition hover:border-brand-red/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-brand-red/10 px-3 py-1 font-semibold text-brand-red">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1 text-brand-slate">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-bold leading-snug text-brand-charcoal">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="transition hover:text-brand-red"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-brand-slate">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-brand-border pt-4 text-sm">
                <span className="text-xs text-brand-slate">{article.publishedAt}</span>
                <Link
                  href={`/articles/${article.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-brand-red hover:underline"
                >
                  Read guide <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
