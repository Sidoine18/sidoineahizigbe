import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Camera, MapPin } from "lucide-react";
import {
  EXPERIENCE_STATUSES,
  EXPERIENCES,
  type ExperienceStatus,
} from "@/data/experiences";
import { DocumentVisual } from "@/components/document-visual";
import { RevealMask, SceneExpand, SceneSlide, ScrollTimelineLine } from "@/components/cinematic-motion";

export const Route = createFileRoute("/experiences")({
  head: () => ({
    meta: [
      { title: "Expériences & Moments Marquants — Sidoine Ahizigbe" },
      {
        name: "description",
        content:
          "Sélections, présentations publiques, initiatives organisées et programmes suivis par Sidoine Ahizigbe : METI UniPods Cohorte 2, Parlement des Jeunes du Bénin, Mois de l'Entrepreneuriat à Abomey.",
      },
      { property: "og:title", content: "Expériences & Moments Marquants — Sidoine Ahizigbe" },
      {
        property: "og:description",
        content:
          "Parcours raconté à travers les expériences réelles de Sidoine Ahizigbe : sélections, événements, formations et projets associés.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExperiencesPage,
});

function statusBadgeStyle(status: ExperienceStatus, dark: boolean): string {
  if (status === "Sélection") {
    return dark
      ? "border-copper/60 bg-copper/20 text-ivory"
      : "border-cobalt bg-cobalt text-ivory";
  }
  if (status === "Organisation & Modération") {
    return dark
      ? "border-ivory/30 bg-ivory/10 text-ivory"
      : "border-graphite bg-graphite text-ivory";
  }
  return dark
    ? "border-ivory/25 bg-transparent text-ivory/90"
    : "border-border bg-ivory-surface text-graphite";
}

function ExperiencesPage() {
  const [selectedStatus, setSelectedStatus] = useState<"Tous" | ExperienceStatus>("Tous");

  const filtered =
    selectedStatus === "Tous"
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.status === selectedStatus);

  const featured = filtered.filter((item) => item.featured);
  const archive = filtered.filter((item) => !item.featured);

  return (
    <div className="overflow-x-clip bg-ivory text-graphite">
      {/* HERO NARRATIF */}
      <section className="relative overflow-hidden border-b border-ivory/10 bg-graphite text-ivory">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24 xl:px-10">
          <p className="font-mono text-[11px] tracking-[0.24em] text-copper uppercase">
            PARCOURS SUR LE TERRAIN · SÉLECTIONS · ÉVÉNEMENTS
          </p>
          <RevealMask className="mt-5">
            <h1 className="max-w-4xl font-display text-4xl font-extrabold tracking-tight text-ivory sm:text-6xl lg:text-7xl">
              Expériences &amp; Moments Marquants
            </h1>
          </RevealMask>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            Au-delà des projets et des compétences, voici les espaces dans lesquels j'évolue :
            sélections internationales, présentations publiques, initiatives organisées et
            programmes de formation — chaque étape avec son statut exact et le projet qu'elle fait
            grandir.
          </p>

          {/* Filtres par statut */}
          <div
            role="tablist"
            aria-label="Filtrer par statut d'expérience"
            className="mt-10 flex flex-wrap gap-2"
          >
            {EXPERIENCE_STATUSES.map((status) => {
              const active = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedStatus(status)}
                  className={`border px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                    active
                      ? "border-copper bg-copper text-ivory"
                      : "border-ivory/20 text-ivory/75 hover:border-ivory/50 hover:text-ivory"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCÈNES MAJEURES — Narration chronologique immersive */}
      {featured.length > 0 && (
        <div className="relative">
          {featured.map((exp, idx) => {
            const isDark = idx % 2 === 1;
            return (
              <section
                key={exp.id}
                className={`relative border-b ${
                  isDark
                    ? "border-ivory/10 bg-graphite text-ivory"
                    : "border-border bg-ivory text-graphite"
                }`}
              >
                <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24 xl:px-10">
                  <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                    {/* Colonne date monumentale + ligne temporelle */}
                    <div className="flex items-start gap-5 lg:col-span-3">
                      <ScrollTimelineLine className="hidden h-48 shrink-0 lg:block" />
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.22em] text-copper uppercase">
                          {exp.sceneNumber}
                        </span>
                        <p
                          className={`mt-2 break-words font-display text-3xl font-extrabold tracking-tight sm:text-5xl ${
                            isDark ? "text-ivory/95" : "text-graphite"
                          }`}
                        >
                          {exp.yearDisplay}
                        </p>
                        <div
                          className={`mt-3 space-y-1.5 font-mono text-[11px] ${
                            isDark ? "text-soft-gray" : "text-muted-foreground"
                          }`}
                        >
                          <p className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 shrink-0 text-copper" />
                            <span>{exp.dateLabel}</span>
                          </p>
                          {exp.location && (
                            <p className="flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 shrink-0 text-copper" />
                              <span>{exp.location}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Contenu éditorial */}
                    <SceneSlide className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center border px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase ${statusBadgeStyle(
                            exp.status,
                            isDark,
                          )}`}
                        >
                          {exp.status}
                        </span>
                        {exp.highlight && (
                          <span className="font-mono text-[11px] font-medium text-copper">
                            {exp.highlight}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                        {exp.title}
                      </h2>

                      <p
                        className={`mt-2 font-mono text-xs tracking-[0.12em] uppercase ${
                          isDark ? "text-ivory/70" : "text-cobalt"
                        }`}
                      >
                        {exp.organization} · {exp.role}
                      </p>

                      <p
                        className={`mt-5 text-base leading-relaxed ${
                          isDark ? "text-ivory/85" : "text-graphite/90"
                        }`}
                      >
                        {exp.summary}
                      </p>

                      <ul
                        className={`mt-5 space-y-3 border-l-2 border-copper/60 pl-4 text-sm leading-relaxed ${
                          isDark ? "text-ivory/75" : "text-muted-foreground"
                        }`}
                      >
                        {exp.details.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>

                      {exp.themes && exp.themes.length > 0 && (
                        <div className="mt-6">
                          <p className="font-mono text-[10px] tracking-[0.2em] text-copper uppercase">
                            Thématiques abordées
                          </p>
                          <ul className="mt-2.5 space-y-2">
                            {exp.themes.map((theme) => (
                              <li
                                key={theme}
                                className={`border px-3.5 py-2.5 text-sm ${
                                  isDark
                                    ? "border-ivory/15 bg-ivory/5 text-ivory/90"
                                    : "border-border bg-ivory-surface text-graphite"
                                }`}
                              >
                                {theme}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {exp.note && (
                        <p
                          className={`mt-5 text-xs italic ${
                            isDark ? "text-soft-gray" : "text-muted-foreground"
                          }`}
                        >
                          {exp.note}
                        </p>
                      )}

                      {exp.relatedProject && (
                        <div className="mt-7">
                          {exp.relatedProject.to === "/konfortech" ? (
                            <Link
                              to="/konfortech"
                              className={`inline-flex items-center gap-2 px-5 py-3 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                                isDark
                                  ? "bg-copper text-ivory hover:bg-ivory hover:text-graphite"
                                  : "bg-cobalt text-ivory hover:bg-graphite"
                              }`}
                            >
                              <span>{exp.relatedProject.label}</span>
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          ) : (
                            <Link
                              to="/projets/$slug"
                              params={{ slug: exp.relatedProject.slug ?? "" }}
                              className={`inline-flex items-center gap-2 px-5 py-3 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                                isDark
                                  ? "bg-copper text-ivory hover:bg-ivory hover:text-graphite"
                                  : "bg-cobalt text-ivory hover:bg-graphite"
                              }`}
                            >
                              <span>{exp.relatedProject.label}</span>
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          )}
                        </div>
                      )}
                    </SceneSlide>

                    {/* Colonne pièce justificative officielle ou espace média */}
                    <div className="lg:col-span-4">
                      {exp.document ? (
                        <SceneExpand>
                          <DocumentVisual url={exp.document.url} alt={exp.document.alt} caption={exp.document.caption} title={exp.title} />
                        </SceneExpand>
                      ) : exp.mediaPlaceholder ? (
                        <div
                          className={`flex min-h-[240px] flex-col justify-between border border-dashed p-6 ${
                            isDark
                              ? "border-ivory/25 bg-ivory/[0.03]"
                              : "border-graphite/25 bg-ivory-surface/70"
                          }`}
                        >
                          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-copper uppercase">
                            <Camera className="h-4 w-4" />
                            <span>{exp.mediaPlaceholder.label}</span>
                          </div>
                          <p
                            className={`mt-6 text-sm leading-relaxed ${
                              isDark ? "text-soft-gray" : "text-muted-foreground"
                            }`}
                          >
                            {exp.mediaPlaceholder.description}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* AUTRES EXPÉRIENCES CONFIRMÉES — Chronologie horizontale / grille structurée */}
      {archive.length > 0 && (
        <section className="bg-ivory-surface py-16 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 xl:px-10">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-cobalt uppercase">
                  AUTRES EXPÉRIENCES CONFIRMÉES
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-graphite sm:text-4xl">
                  Formations, hackathons &amp; responsabilités de terrain
                </h2>
              </div>
              <p className="max-w-md text-sm text-muted-foreground">
                Chaque entrée distingue clairement formation, engagement communautaire ou
                coordination événementielle.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {archive.map((exp, idx) => (
                <SceneSlide
                  key={exp.id}
                  delay={idx * 0.05}
                  className="flex flex-col justify-between border border-border bg-ivory p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-copper">
                        {exp.dateLabel}
                      </span>
                      <span
                        className={`border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase ${statusBadgeStyle(
                          exp.status,
                          false,
                        )}`}
                      >
                        {exp.status}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-graphite">
                      {exp.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-cobalt uppercase">
                      {exp.organization} · {exp.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {exp.summary}
                    </p>
                  </div>

                  {exp.document && (
                    <div className="mt-5 text-muted-foreground">
                      <DocumentVisual url={exp.document.url} alt={exp.document.alt} caption={exp.document.caption} title={exp.title} />
                    </div>
                  )}

                  {exp.relatedProject && (
                    <div className="mt-6 border-t border-border pt-4">
                      {exp.relatedProject.to === "/konfortech" ? (
                        <Link
                          to="/konfortech"
                          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-cobalt uppercase hover:underline"
                        >
                          <span>{exp.relatedProject.label}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <Link
                          to="/projets/$slug"
                          params={{ slug: exp.relatedProject.slug ?? "" }}
                          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-cobalt uppercase hover:underline"
                        >
                          <span>{exp.relatedProject.label}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  )}
                </SceneSlide>
              ))}
            </div>
          </div>
        </section>
      )}


    </div>
  );
}