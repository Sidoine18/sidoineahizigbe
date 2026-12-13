import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import {
  KONFORTECH_APPROACH,
  KONFORTECH_DOMAINS,
  KONFORTECH_INFO,
  KONFORTECH_PORTFOLIO,
  KONFORTECH_TEAM_CAPABILITIES,
} from "@/data/konfortech";
import { ParallaxFrame, RevealMask, SceneExpand, SceneSlide } from "@/components/cinematic-motion";

export const Route = createFileRoute("/konfortech")({
  head: () => ({
    meta: [
      { title: "KONFORTECH BÉNIN — Concepteur de Solutions Techniques | Web & Climatisation" },
      {
        name: "description",
        content:
          "Présentation institutionnelle de KONFORTECH BÉNIN : développement web, froid et climatisation, froid industriel, maintenance, énergie solaire, électricité et plomberie.",
      },
      { property: "og:title", content: "KONFORTECH BÉNIN — Solutions Techniques | Web & Climatisation" },
      {
        property: "og:description",
        content:
          "Découvrez KONFORTECH BÉNIN, ses domaines d'expertise, son approche technique et son site officiel konfortechbenin.online.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KonfortechPage,
});

function KonfortechPage() {
  return (
    <div className="bg-konfortech-ice text-konfortech-navy">
      {/* A. HERO INSTITUTIONNEL — Identité propre KONFORTECH BÉNIN */}
      <section className="relative overflow-hidden bg-konfortech-navy text-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-24 xl:px-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 border border-ivory/20 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.2em] text-ivory/90 uppercase">
              <span className="h-2 w-2 bg-konfortech-blue" />
              <span>ENTREPRISE · ABOMEY, BÉNIN</span>
            </div>

            <RevealMask className="mt-6">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-ivory sm:text-6xl lg:text-7xl">
                {KONFORTECH_INFO.name}
              </h1>
            </RevealMask>

            <p className="mt-4 font-mono text-xs tracking-[0.16em] text-konfortech-ice/80 uppercase sm:text-sm">
              {KONFORTECH_INFO.signature}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
              {KONFORTECH_INFO.presentation}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={KONFORTECH_INFO.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-konfortech-blue px-6 py-3.5 font-mono text-xs tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-ivory hover:text-konfortech-navy"
              >
                <span>Visiter le site officiel</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-ivory/30 px-6 py-3.5 font-mono text-xs tracking-[0.16em] text-ivory uppercase transition-colors hover:border-konfortech-blue hover:text-konfortech-ice"
              >
                <span>Demander un devis</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SceneExpand>
              <div className="border border-ivory/15 bg-ivory/5 p-3">
                <ParallaxFrame
                  src="/images/konfortech.png"
                  alt="Identité officielle de KONFORTECH BÉNIN"
                  className="aspect-[4/3] w-full"
                  strength={24}
                />
                <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.18em] text-ivory/75 uppercase">
                  <span>Fondée en {KONFORTECH_INFO.founded}</span>
                  <a
                    href={KONFORTECH_INFO.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-ivory hover:underline"
                  >
                    <span>konfortechbenin.online</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </SceneExpand>
          </div>
        </div>
      </section>

      {/* MISSION, VISION, PHILOSOPHIE */}
      <section className="border-b border-konfortech-navy/12 bg-ivory-surface">
        <div className="mx-auto grid max-w-[1440px] divide-y divide-konfortech-navy/12 px-4 sm:px-6 lg:grid-cols-3 lg:divide-x lg:divide-y-0 xl:px-10">
          {[
            { label: "Mission", text: KONFORTECH_INFO.mission },
            { label: "Vision", text: KONFORTECH_INFO.vision },
            { label: "Philosophie", text: KONFORTECH_INFO.philosophy },
          ].map((item, idx) => (
            <SceneSlide key={item.label} delay={idx * 0.08} className="py-10 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <p className="font-mono text-[11px] tracking-[0.2em] text-konfortech-blue uppercase">
                {item.label}
              </p>
              <p className="mt-4 text-base leading-relaxed text-konfortech-navy/90">{item.text}</p>
            </SceneSlide>
          ))}
        </div>
      </section>

      {/* B. À PROPOS DE L'ENTREPRISE */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24 xl:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.22em] text-konfortech-blue uppercase">
              À propos de l'entreprise
            </p>
            <RevealMask className="mt-3">
              <h2 className="font-display text-3xl font-bold tracking-tight text-konfortech-navy sm:text-5xl">
                La technologie au service du confort et de la performance.
              </h2>
            </RevealMask>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-konfortech-slate lg:col-span-7 lg:text-lg">
            {KONFORTECH_INFO.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="pt-2 font-mono text-xs tracking-[0.14em] text-konfortech-navy uppercase">
              Zone d'ancrage : {KONFORTECH_INFO.location}
            </p>
          </div>
        </div>
      </section>

      {/* C. DOMAINES D'EXPERTISE (7 domaines réels) */}
      <section className="border-y border-konfortech-navy/12 bg-konfortech-navy text-ivory">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24 xl:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-ivory/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-konfortech-blue uppercase">
                Domaines d'expertise
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Sept pôles d'intervention complémentaires
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ivory/75">
              De la conception numérique aux installations thermiques, électriques et hydrauliques,
              chaque prestation suit un cahier des charges précis.
            </p>
          </div>

          <div className="mt-10 divide-y divide-ivory/15">
            {KONFORTECH_DOMAINS.map((domain, idx) => (
              <SceneSlide
                key={domain.code}
                delay={idx * 0.04}
                className="grid gap-6 py-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-1">
                  <span className="font-mono text-sm text-konfortech-blue">{domain.code}</span>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-bold text-ivory">{domain.title}</h3>
                  <p className="mt-1.5 text-sm text-ivory/70">{domain.summary}</p>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-ivory/85">{domain.details}</p>
                </div>
                <div className="lg:col-span-2">
                  {domain.imageUrl && (
                    <div className="overflow-hidden border border-ivory/15">
                      <img
                        src={domain.imageUrl}
                        alt={domain.title}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  )}
                </div>
              </SceneSlide>
            ))}
          </div>
        </div>
      </section>

      {/* D. APPROCHE TECHNIQUE */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24 xl:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.22em] text-konfortech-blue uppercase">
            Approche technique
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-konfortech-navy sm:text-5xl">
            Une méthode en cinq étapes, de l'étude au suivi.
          </h2>
        </div>

        <div className="mt-12 grid gap-px bg-konfortech-navy/15 sm:grid-cols-2 lg:grid-cols-5">
          {KONFORTECH_APPROACH.map((item, idx) => (
            <SceneSlide key={item.step} delay={idx * 0.06} className="bg-ivory-surface p-6">
              <span className="font-mono text-xs text-konfortech-blue">ÉTAPE {item.step}</span>
              <h3 className="mt-4 font-display text-xl font-bold text-konfortech-navy">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-konfortech-slate">
                {item.description}
              </p>
            </SceneSlide>
          ))}
        </div>
      </section>

      {/* E. ÉQUIPE & COMPÉTENCES + G. PARTENARIATS */}
      <section className="border-y border-konfortech-navy/12 bg-ivory-surface">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24 xl:px-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.22em] text-konfortech-blue uppercase">
              Équipe & compétences techniques
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-konfortech-navy sm:text-4xl">
              Des savoir-faire techniques complémentaires, sans promesses artificielles.
            </h2>
            <div className="mt-8 space-y-6">
              {KONFORTECH_TEAM_CAPABILITIES.map((cap) => (
                <div key={cap.axis} className="flex gap-4 border-t border-konfortech-navy/12 pt-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-konfortech-blue" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-konfortech-navy">
                      {cap.axis}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-konfortech-slate">
                      {cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-konfortech-navy/15 bg-konfortech-ice p-8">
              <p className="font-mono text-[11px] tracking-[0.22em] text-konfortech-blue uppercase">
                Partenariats & collaborations
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold text-konfortech-navy">
                Ouvert aux collaborations techniques et institutionnelles
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-konfortech-slate">
                KONFORTECH BÉNIN développe des collaborations avec des acteurs techniques, des
                entreprises locales et des structures souhaitant allier expertise terrain et
                solutions numériques.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-konfortech-slate">
                Pour consulter les actualités officielles de l'entreprise, ses partenaires
                confirmés et ses offres détaillées, rendez-vous directement sur le site officiel.
              </p>
              <a
                href={KONFORTECH_INFO.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-konfortech-blue uppercase hover:underline"
              >
                <span>Accéder à konfortechbenin.online</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* F. PROJETS ET RÉALISATIONS */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24 xl:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-konfortech-blue uppercase">
              Portfolio & réalisations disponibles
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-konfortech-navy sm:text-5xl">
              Travaux numériques et techniques
            </h2>
          </div>
          <a
            href={KONFORTECH_INFO.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.16em] text-konfortech-blue uppercase hover:underline"
          >
            <span>Voir le site officiel</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {KONFORTECH_PORTFOLIO.map((item, idx) => {
            const isExternal = item.url.startsWith("http");
            return (
              <SceneSlide
                key={item.title}
                delay={idx * 0.08}
                className="group border border-konfortech-navy/15 bg-ivory-surface"
              >
                <div className="overflow-hidden border-b border-konfortech-navy/10">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-konfortech-blue uppercase">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-konfortech-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-konfortech-slate">
                    {item.description}
                  </p>
                  <div className="mt-5">
                    {isExternal ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-konfortech-blue uppercase hover:underline"
                      >
                        <span>Consulter</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        to="/projets/$slug"
                        params={{ slug: item.url.replace("/projets/", "") }}
                        className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-konfortech-blue uppercase hover:underline"
                      >
                        <span>Voir le dossier projet</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </SceneSlide>
            );
          })}
        </div>
      </section>

      {/* H. CONTACT ET COLLABORATION */}
      <section className="bg-konfortech-navy text-ivory">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24 xl:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.22em] text-konfortech-blue uppercase">
                Contact & collaboration
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Solliciter KONFORTECH BÉNIN pour votre projet technique ou digital.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/80">
                Entreprises, institutions, particuliers et partenaires : échangez directement avec
                l'équipe ou visitez le site officiel pour découvrir l'ensemble des services.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={KONFORTECH_INFO.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-konfortech-blue px-6 py-3.5 font-mono text-xs tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-ivory hover:text-konfortech-navy"
                >
                  <span>Visiter le site officiel</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-ivory/30 px-6 py-3.5 font-mono text-xs tracking-[0.16em] text-ivory uppercase transition-colors hover:border-ivory"
                >
                  <span>Demander un devis</span>
                </Link>
                <a
                  href={KONFORTECH_INFO.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-ivory/30 px-6 py-3.5 font-mono text-xs tracking-[0.16em] text-ivory uppercase transition-colors hover:border-konfortech-blue"
                >
                  <span>Contacter l'entreprise</span>
                </a>
              </div>
            </div>

            <div className="space-y-4 border border-ivory/15 bg-ivory/5 p-8 lg:col-span-5">
              <div className="flex items-center gap-3 text-sm text-ivory/90">
                <MapPin className="h-4 w-4 text-konfortech-blue" />
                <span>{KONFORTECH_INFO.location}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-ivory/90">
                <Phone className="h-4 w-4 text-konfortech-blue" />
                <a href={`tel:${KONFORTECH_INFO.phone.replace(/\s+/g, "")}`} className="hover:underline">
                  {KONFORTECH_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-ivory/90">
                <Mail className="h-4 w-4 text-konfortech-blue" />
                <a href={`mailto:${KONFORTECH_INFO.email}`} className="hover:underline">
                  {KONFORTECH_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}