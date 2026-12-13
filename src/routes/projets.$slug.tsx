import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProjectBySlug } from "@/data/projects";
import { DocumentVisual } from "@/components/document-visual";

export const Route = createFileRoute("/projets/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.project.title} — Projets | Sidoine Ahizigbe`
          : "Projet introuvable — Sidoine Ahizigbe",
      },
      {
        name: "description",
        content: loaderData?.project.summary ?? "Projets techniques et numériques de Sidoine Ahizigbe.",
      },
      { property: "og:title", content: loaderData ? `${loaderData.project.title} — Sidoine Ahizigbe` : "Projets — Sidoine Ahizigbe" },
      { property: "og:description", content: loaderData?.project.summary ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { project } = Route.useLoaderData();

  return (
    <div className="bg-midnight text-studio-white">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-20">
        <div className="border-b border-border pb-6">
          <Link
            to="/projets"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase hover:text-studio-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Tous les projets</span>
          </Link>
        </div>

        <header className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase">
              <span className="text-editorial-gold">{project.code}</span>
              <span className="text-border">|</span>
              <span className="text-broadcast-red">{project.status}</span>
              <span className="text-border">|</span>
              <span className="text-muted-foreground">{project.year}</span>
            </div>
            <h1 className="mt-4 font-display text-5xl font-bold tracking-[0.03em] uppercase sm:text-7xl">
              {project.title}
            </h1>
            <p className="mt-3 font-editorial text-2xl text-editorial-gold italic sm:text-3xl">
              {project.subtitle}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-broadcast-red px-6 py-3.5 font-mono text-xs tracking-[0.18em] text-studio-white uppercase hover:bg-broadcast-red/90"
              >
                <span>Ouvrir la plateforme</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </header>

        {/* Visual presentation */}
        <div className="mt-12">
          {project.imageUrl ? (
            <div className="text-muted-foreground">
              <DocumentVisual url={project.imageUrl} alt={project.title} caption={project.description} title={project.title} fit={project.imageFit ?? "cover"} />
            </div>
          ) : (
            <div className="flex min-h-[260px] flex-col justify-between border border-border bg-midnight-elevated p-8">
              <span className="font-mono text-xs tracking-[0.2em] text-editorial-gold uppercase">
                RESSOURCE VISUELLE EN COURS DE DOCUMENTATION
              </span>
              <p className="max-w-xl text-sm text-muted-foreground">
                Aucune photographie ou capture publique n'est encore associée à ce projet. Son
                statut actuel est : <strong className="text-studio-white">{project.status}</strong>.
              </p>
            </div>
          )}
        </div>

        {project.secondaryImageUrl && (
          <section className="mt-10 text-muted-foreground">
            <h2 className="mb-4 font-editorial text-2xl text-studio-white">Visuel complémentaire</h2>
            <DocumentVisual url={project.secondaryImageUrl} alt={project.secondaryImageAlt ?? `Visuel complémentaire de ${project.title}`} caption={project.secondaryImageAlt ?? project.subtitle} title={`${project.title} — Visuel complémentaire`} />
          </section>
        )}

        {/* Technical specifications & editorial brief */}
        <div className="mt-12 grid gap-10 border-t border-border pt-10 lg:grid-cols-12">
          <dl className="space-y-6 lg:col-span-4">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.22em] text-editorial-gold uppercase">
                État d'avancement réel
              </dt>
              <dd className="mt-1 text-base font-medium text-studio-white">{project.status}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.22em] text-editorial-gold uppercase">
                Rôle
              </dt>
              <dd className="mt-1 text-base text-studio-white">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.22em] text-editorial-gold uppercase">
                Catégorie
              </dt>
              <dd className="mt-1 text-base text-studio-white">{project.category}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.22em] text-editorial-gold uppercase">
                Domaines
              </dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="space-y-8 lg:col-span-8 lg:border-l lg:border-border lg:pl-10">
            <div>
              <h2 className="font-mono text-xs tracking-[0.22em] text-broadcast-red uppercase">
                Contexte
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-studio-white/85">{project.context}</p>
            </div>
            <div>
              <h2 className="font-mono text-xs tracking-[0.22em] text-broadcast-red uppercase">
                Objectif
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-studio-white/85">
                {project.objective}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}