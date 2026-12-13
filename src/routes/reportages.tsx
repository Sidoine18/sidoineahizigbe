import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DocumentVisual } from "@/components/document-visual";
import { VISUAL_REPORTS } from "@/data/reports";

export const Route = createFileRoute("/reportages")({
  head: () => ({
    meta: [
      { title: "Documentation visuelle & Réalisations — Sidoine Ahizigbe" },
      {
        name: "description",
        content:
          "Archive photographique, visuels de projets et captures techniques documentant les réalisations de Sidoine Ahizigbe.",
      },
      { property: "og:title", content: "Documentation visuelle — Sidoine Ahizigbe" },
      {
        property: "og:description",
        content: "Documentation visuelle des projets, plateformes et dépôts de Sidoine Ahizigbe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportagesPage,
});

function ReportagesPage() {
  const [filter, setFilter] = useState<string>("TOUT");
  const categories = ["TOUT", ...Array.from(new Set(VISUAL_REPORTS.map((r) => r.category)))];
  const items =
    filter === "TOUT" ? VISUAL_REPORTS : VISUAL_REPORTS.filter((r) => r.category === filter);

  return (
    <div className="bg-midnight text-studio-white">
      <header className="border-b border-border">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:py-20 xl:px-10">
          <p className="font-mono text-[11px] tracking-[0.24em] text-broadcast-red uppercase">
            RUBRIQUE 05 · ARCHIVE &amp; PLANCHE CONTACT
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold tracking-[0.03em] uppercase sm:text-7xl">
            Documentation visuelle
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            Photographies réelles, présentations de projets et captures de dépôts publics GitHub
            documentant le parcours et les réalisations de Sidoine Ahizigbe.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button key={cat} variant="ghost" onClick={() => setFilter(cat)} aria-pressed={filter === cat}
                className={`h-auto whitespace-normal rounded-none border px-3.5 py-2 font-mono text-[11px] uppercase ${filter === cat ? "border-editorial-gold bg-editorial-gold text-midnight" : "border-border text-muted-foreground hover:text-studio-white"}`}>
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:py-20 xl:px-10">
        <div className="grid gap-10 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.id} className="min-w-0 border-b border-border pb-8">
              <DocumentVisual url={item.imageUrl} alt={item.imageAlt} caption={item.caption} title={item.title} />
              <div className="mt-4">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase">
                  <span className="text-editorial-gold">
                    {item.code} · {item.category}
                  </span>
                  <span className="text-muted-foreground">{item.date}</span>
                </div>
                <h2 className="mt-2 font-editorial text-2xl text-studio-white sm:text-3xl">
                  {item.title}
                </h2>
                {item.externalUrl && (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.16em] text-broadcast-red uppercase hover:text-studio-white"
                  >
                    <span>{item.externalLabel ?? "Ouvrir"}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>


    </div>
  );
}