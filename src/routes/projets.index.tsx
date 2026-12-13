import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export const Route = createFileRoute("/projets/")({
  head: () => ({
    meta: [
      { title: "Innovations & Projets — Sidoine Ahizigbe" },
      {
        name: "description",
        content:
          "Découvrez les 8 projets et explorations de Sidoine Ahizigbe : KONFORTECH BÉNIN, SkyHarvest AgriTech, ClimConnect, ColdTrack, AERZUA Academy, MoleculeX, CampusEvent et Abomey 3D.",
      },
      { property: "og:title", content: "Innovations & Projets — Sidoine Ahizigbe" },
      {
        property: "og:description",
        content: "Projets actifs, plateformes en ligne, prototypes IoT et explorations académiques.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjetsPage,
});

function ProjetsPage() {
  const [category, setCategory] = useState<string>("TOUT");
  const categories = ["TOUT", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const visibleProjects =
    category === "TOUT" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <div className="bg-midnight text-studio-white">
      <header className="border-b border-border">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:py-20 xl:px-10">
          <p className="font-mono text-[11px] tracking-[0.24em] text-editorial-gold uppercase">
            RUBRIQUE 04 · MAGAZINE TECHNIQUE &amp; R&amp;D
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold tracking-[0.03em] uppercase sm:text-7xl">
            Innovations &amp; Projets
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            Chaque initiative est présentée avec son état réel d'avancement : structure active,
            plateforme en ligne, prototype en développement, concept ou exploration académique.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  category === cat
                    ? "border-broadcast-red bg-broadcast-red text-studio-white"
                    : "border-border text-muted-foreground hover:border-editorial-gold hover:text-studio-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="divide-y divide-border">
        {visibleProjects.map((project, index) => {
          const reversed = index % 2 === 1;
          return (
            <section key={project.slug} className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:py-20 xl:px-10">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
                  {project.imageUrl ? (
                    <Link
                      to="/projets/$slug"
                      params={{ slug: project.slug }}
                      className="group block overflow-hidden border border-border bg-midnight-elevated"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className={`h-full w-full ${project.imageFit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.03]`}
                        />
                      </div>
                    </Link>
                  ) : (
                    <Link
                      to="/projets/$slug"
                      params={{ slug: project.slug }}
                      className="flex aspect-[16/10] flex-col justify-between border border-border bg-midnight-elevated p-8 transition-colors hover:border-editorial-gold"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-editorial-gold uppercase">
                        <span>{project.code}</span>
                        <span>VISUEL EN PRÉPARATION</span>
                      </div>
                      <div>
                        <p className="font-display text-4xl font-bold tracking-[0.04em] text-studio-white uppercase">
                          {project.title}
                        </p>
                        <p className="mt-2 font-mono text-xs text-muted-foreground uppercase">
                          {project.status}
                        </p>
                      </div>
                    </Link>
                  )}
                </div>

                <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase">
                    <span className="text-editorial-gold">{project.code}</span>
                    <span className="text-border">|</span>
                    <span className="text-broadcast-red">{project.status}</span>
                    <span className="text-border">|</span>
                    <span className="text-muted-foreground">{project.role}</span>
                  </div>

                  <h2 className="mt-4 font-display text-4xl font-bold tracking-[0.03em] text-studio-white uppercase sm:text-5xl">
                    {project.title}
                  </h2>
                  <p className="mt-2 font-editorial text-2xl text-editorial-gold italic">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-studio-white/80">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-border px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      to="/projets/$slug"
                      params={{ slug: project.slug }}
                      className="inline-flex items-center gap-2 bg-broadcast-red px-5 py-3 font-mono text-xs tracking-[0.18em] text-studio-white uppercase transition-colors hover:bg-broadcast-red/90"
                    >
                      <span>Ouvrir le dossier</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-border px-5 py-3 font-mono text-xs tracking-[0.18em] text-studio-white uppercase transition-colors hover:border-editorial-gold hover:text-editorial-gold"
                      >
                        <span>Accéder au site</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}