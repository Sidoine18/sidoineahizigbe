import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { CERTIFICATIONS, CORE_VALUES, LANGUAGES, TIMELINE_MILESTONES } from "@/data/timeline";
import { CONTACT_INFO } from "@/data/media";
import { DocumentVisual } from "@/components/document-visual";

export const Route = createFileRoute("/parcours")({
  head: () => ({
    meta: [
      { title: "Parcours & Compétences — Sidoine Ahizigbe" },
      {
        name: "description",
        content:
          "Parcours personnel et professionnel de Sidoine Ahizigbe : CEG Avogbanna, licence Froid & Climatisation à l'UNSTIM, Bénin Boost Digital Service et KONFORTECH BÉNIN.",
      },
      { property: "og:title", content: "Parcours & Compétences — Sidoine Ahizigbe" },
      {
        property: "og:description",
        content: "Chronologie documentaire, certifications, valeurs et langues de Sidoine Ahizigbe.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ParcoursPage,
});

function ParcoursPage() {
  return (
    <div className="bg-midnight text-studio-white">
      {/* Documentary opening */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
          <div className="px-4 py-14 sm:px-6 lg:col-span-7 lg:border-r lg:border-border lg:py-20 xl:px-10">
            <p className="font-mono text-[11px] tracking-[0.24em] text-editorial-gold uppercase">
              RUBRIQUE 03 · RÉCIT DOCUMENTAIRE
            </p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] font-bold tracking-[0.03em] uppercase sm:text-7xl">
              Entre terrain énergétique &amp; code.
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-studio-white/85">
              Basé à Abomey, Sidoine Ahizigbe se forme en Froid &amp; Climatisation à l'UNSTIM, au
              sein de l'École Nationale Supérieure de Génie Énergétique et Procédés (licence en
              cours, 2024–2027). Son parcours associe les installations techniques, le diagnostic et
              la maintenance à une pratique constante du numérique.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Co-fondateur de Bénin Boost Digital Service (2025–2026), puis fondateur de KONFORTECH
              BÉNIN en août 2026, il relie le froid, la technologie et la communication pour
              transformer des idées en solutions concrètes.
            </p>

            <div className="mt-8">
              <a
                href={CONTACT_INFO.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-broadcast-red px-6 py-3.5 font-mono text-xs tracking-[0.18em] text-studio-white uppercase transition-colors hover:bg-broadcast-red/90"
              >
                <Download className="h-4 w-4" />
                <span>Télécharger le CV (PDF)</span>
              </a>
            </div>
          </div>

          <div className="relative min-h-[380px] bg-midnight-elevated lg:col-span-5">
            <img
              src="/images/hero.jpg"
              alt="Sidoine Ahizigbe — Portrait"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 border-t border-border bg-midnight/90 px-6 py-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-editorial-gold uppercase">
                ABOMEY, ZOU — BÉNIN
              </p>
              <p className="mt-1 text-sm text-studio-white/85">
                Licence Froid &amp; Climatisation · UNSTIM (2024–2027)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chaptered timeline */}
      <section className="border-b border-border bg-midnight-elevated">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24 xl:px-10">
          <p className="font-mono text-[11px] tracking-[0.24em] text-broadcast-red uppercase">
            CHRONOLOGIE 2017 — 2026
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-[0.03em] uppercase sm:text-5xl">
            Les chapitres clés
          </h2>

          <div className="mt-10 divide-y divide-border border-y border-border">
            {TIMELINE_MILESTONES.map((step) => (
              <div key={step.chapter} className="grid gap-4 py-8 lg:grid-cols-12 lg:items-baseline">
                <div className="font-mono text-[11px] tracking-[0.22em] text-editorial-gold uppercase lg:col-span-2">
                  {step.chapter}
                </div>
                <div className="font-display text-2xl text-broadcast-red uppercase lg:col-span-3">
                  {step.period}
                </div>
                <div className="lg:col-span-7">
                  <h3 className="font-editorial text-3xl text-studio-white">{step.title}</h3>
                  <p className="mt-1 font-mono text-xs tracking-[0.14em] text-editorial-gold uppercase">
                    {step.organization}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Values on paper contrast */}
      <section className="paper-band border-b border-paper-border">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24 xl:px-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.24em] text-broadcast-red uppercase">
              CERTIFICATIONS &amp; FORMATIONS
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-[0.03em] text-paper-ink uppercase">
              Qualifications attestées
            </h2>

            <ul className="mt-8 divide-y divide-paper-border border-t border-paper-border">
              {CERTIFICATIONS.map((cert) => (
                <li key={`${cert.issuer}-${cert.title}`} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.16em] uppercase">
                    <span className="text-broadcast-red">{cert.issuer}</span>
                    {cert.date && <span className="text-paper-muted">{cert.date}</span>}
                  </div>
                  <p className="mt-1 font-editorial text-2xl text-paper-ink">{cert.title}</p>
                  {cert.validity && <p className="mt-2 text-sm text-paper-muted">{cert.validity}</p>}
                  {cert.document && (
                    <div className="mt-4 max-w-2xl text-paper-muted">
                      <DocumentVisual url={cert.document.url} alt={cert.document.alt} caption={cert.document.caption} title={cert.title} />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-paper-border lg:pl-10">
            <p className="font-mono text-[11px] tracking-[0.24em] text-broadcast-red uppercase">
              PRINCIPES DIRECTEURS
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-[0.03em] text-paper-ink uppercase">
              Valeurs &amp; Langues
            </h2>

            <div className="mt-8 space-y-6">
              {CORE_VALUES.map((val) => (
                <div key={val.title} className="border-t border-paper-border pt-4">
                  <h3 className="font-display text-xl tracking-[0.04em] text-paper-ink uppercase">
                    {val.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-paper-muted">{val.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 border-t-2 border-paper-ink pt-6">
              <h3 className="font-mono text-xs tracking-[0.2em] text-paper-ink uppercase">
                Langues parlées
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {LANGUAGES.map((lang) => (
                  <li key={lang.name} className="flex items-baseline justify-between gap-4">
                    <span className="font-medium text-paper-ink">{lang.name}</span>
                    <span className="text-paper-muted">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}