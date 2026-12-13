import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Share2 } from "lucide-react";
import { toast } from "sonner";
import { getArticleBySlug, NEWS_ARTICLES } from "@/data/news";

export const Route = createFileRoute("/actualites/$slug")({
  loader: ({ params }) => {
    const article = getArticleBySlug(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.article.title} — Sidoine Ahizigbe`
          : "Publication introuvable — Sidoine Ahizigbe",
      },
      {
        name: "description",
        content: loaderData?.article.excerpt ?? "Publications personnelles de Sidoine Ahizigbe.",
      },
      { property: "og:title", content: loaderData ? `${loaderData.article.title} — Sidoine Ahizigbe` : "Publications — Sidoine Ahizigbe" },
      { property: "og:description", content: loaderData?.article.excerpt ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticleDetailPage,
});

function ArticleDetailPage() {
  const { article } = Route.useLoaderData();
  const others = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Lien de l'article copié.");
    } catch {
      toast.error("Impossible de copier le lien.");
    }
  };

  return (
    <article className="paper-band min-h-screen">
      <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 lg:py-20">
        <div className="flex items-center justify-between border-b border-paper-border pb-6">
          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-paper-ink uppercase hover:text-broadcast-red"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour aux actualités</span>
          </Link>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 border border-paper-border px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-paper-ink uppercase hover:border-broadcast-red hover:text-broadcast-red"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Partager</span>
          </button>
        </div>

        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase">
            <span className="text-broadcast-red">{article.tag}</span>
            <span className="text-paper-muted">·</span>
            <span className="text-paper-muted">{article.date}</span>
            <span className="text-paper-muted">·</span>
            <span className="text-paper-muted">{article.readTime}</span>
          </div>
          <h1 className="mt-4 font-editorial text-4xl leading-[1.06] text-paper-ink sm:text-6xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-paper-muted sm:text-xl">
            {article.subtitle}
          </p>
        </header>

        {article.imageUrl && (
          <figure className="mt-10">
            <div className="aspect-[16/9] overflow-hidden bg-midnight">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="h-full w-full object-cover"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="mt-3 font-mono text-[11px] tracking-[0.12em] text-paper-muted">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        <div className="mt-12 max-w-3xl space-y-6 text-lg leading-relaxed text-paper-ink/90">
          {article.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {article.relatedProjectSlug && (
          <div className="mt-12 border-y border-paper-border py-6">
            <Link
              to="/projets/$slug"
              params={{ slug: article.relatedProjectSlug }}
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-broadcast-red uppercase hover:text-paper-ink"
            >
              <span>Consulter le dossier projet associé</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        <section className="mt-16">
          <h2 className="font-mono text-xs tracking-[0.22em] text-paper-muted uppercase">
            À lire également
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                to="/actualites/$slug"
                params={{ slug: item.slug }}
                className="group block border-t border-paper-border pt-4"
              >
                <span className="font-mono text-[10px] tracking-[0.18em] text-broadcast-red uppercase">
                  {item.tag}
                </span>
                <h3 className="mt-2 font-editorial text-2xl leading-snug text-paper-ink group-hover:text-broadcast-red">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}