import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/news";

export const Route = createFileRoute("/actualites/")({
  head: () => ({
    meta: [
      { title: "Publications — Sidoine Ahizigbe" },
      {
        name: "description",
        content:
          "Dossiers, annonces et jalons de Sidoine Ahizigbe : KONFORTECH BÉNIN, Cool Training GIZ Proklima, plateformes en ligne et engagements 2026.",
      },
      { property: "og:title", content: "Publications — Sidoine Ahizigbe" },
      { property: "og:description", content: "Annonces, projets et étapes personnelles de Sidoine Ahizigbe." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActualitesPage,
});

function ActualitesPage() {
  const [selectedTag, setSelectedTag] = useState<string>("TOUT");
  const tags = ["TOUT", ...Array.from(new Set(NEWS_ARTICLES.map((a) => a.tag)))];
  const filtered =
    selectedTag === "TOUT"
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.tag === selectedTag);

  return (
    <div className="paper-band min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:py-20 xl:px-10">
        <header className="border-b-2 border-paper-ink pb-8">
          <p className="font-mono text-[11px] tracking-[0.24em] text-broadcast-red uppercase">
            RUBRIQUE 02 · ÉDITION &amp; DOSSIERS
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold tracking-[0.03em] text-paper-ink uppercase sm:text-7xl">
            Actualités
          </h1>
          <p className="mt-4 max-w-2xl text-base text-paper-muted">
            Jalons entrepreneuriaux, certifications techniques, mises en ligne et engagements
            documentés à partir des réalisations réelles de Sidoine Ahizigbe.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  selectedTag === tag
                    ? "border-paper-ink bg-paper-ink text-studio-white"
                    : "border-paper-border text-paper-ink hover:border-broadcast-red hover:text-broadcast-red"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </header>

        <div className="divide-y divide-paper-border">
          {filtered.map((article, idx) => (
            <article key={article.slug} className="py-10">
              <Link
                to="/actualites/$slug"
                params={{ slug: article.slug }}
                className="group grid gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-5">
                  {article.imageUrl ? (
                    <div className="aspect-[16/10] overflow-hidden bg-midnight">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center border border-paper-border bg-midnight text-studio-white">
                      <span className="font-mono text-xs tracking-[0.2em] uppercase">
                        ÉDITION {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
                    <span className="text-broadcast-red">{article.tag}</span>
                    <span className="text-paper-muted">·</span>
                    <span className="text-paper-muted">{article.date}</span>
                    <span className="text-paper-muted">·</span>
                    <span className="text-paper-muted">{article.readTime} de lecture</span>
                  </div>
                  <h2 className="mt-3 font-editorial text-3xl leading-tight text-paper-ink transition-colors group-hover:text-broadcast-red sm:text-4xl">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-paper-muted">
                    {article.excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-paper-ink uppercase group-hover:text-broadcast-red">
                    <span>Lire l'article</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}