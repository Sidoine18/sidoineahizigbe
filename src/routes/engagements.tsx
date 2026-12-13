import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ENGAGEMENTS } from "@/data/engagements";

export const Route = createFileRoute("/engagements")({
  head: () => ({
    meta: [
      { title: "Engagements & Interventions — Sidoine Ahizigbe" },
      {
        name: "description",
        content:
          "Engagements associatifs, tech et citoyens de Sidoine Ahizigbe : AERZU/UNSTIM, 10 000 Codeurs, MIABE Hackathon, Digit's Crea Awards, TECH NOVA CHALLENGE et ONG Secours Populaire.",
      },
      { property: "og:title", content: "Engagements — Sidoine Ahizigbe" },
      {
        property: "og:description",
        content: "Responsabilités associatives, représentation tech et actions citoyennes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EngagementsPage,
});

function EngagementsPage() {
  return (
    <div className="paper-band min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:py-20 xl:px-10">
        <header className="grid gap-8 border-b-2 border-paper-ink pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.24em] text-broadcast-red uppercase">
              RUBRIQUE 06 · LEADERSHIP &amp; INTERVENTIONS
            </p>
            <h1 className="mt-3 font-display text-5xl font-bold tracking-[0.03em] text-paper-ink uppercase sm:text-7xl">
              Engagements
            </h1>
          </div>
          <p className="text-base leading-relaxed text-paper-muted lg:col-span-4">
            Six engagements actifs sur le terrain étudiant, technologique, médiatique et citoyen au
            Bénin et à l'international.
          </p>
        </header>

        <div className="divide-y divide-paper-border">
          {ENGAGEMENTS.map((item, idx) => (
            <div
              key={item.id}
              className="grid gap-4 py-8 lg:grid-cols-12 lg:items-baseline"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-paper-muted lg:col-span-1">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <div className="font-mono text-xs tracking-[0.18em] text-broadcast-red uppercase lg:col-span-2">
                {item.period}
              </div>
              <div className="lg:col-span-4">
                <h2 className="font-display text-2xl font-bold tracking-[0.03em] text-paper-ink uppercase sm:text-3xl">
                  {item.organization}
                </h2>
                <p className="mt-1 font-mono text-[11px] tracking-[0.16em] text-paper-muted uppercase">
                  {item.scope}
                </p>
              </div>
              <div className="lg:col-span-5">
                <p className="font-editorial text-2xl text-paper-ink">{item.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col justify-between gap-6 border-t-2 border-paper-ink pt-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[0.03em] text-paper-ink uppercase">
              Inviter Sidoine Ahizigbe à intervenir
            </h2>
            <p className="mt-1 text-sm text-paper-muted">
              Conférences, panels étudiants, hackathons, médias ou partenariats associatifs.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-paper-ink px-6 py-3.5 font-mono text-xs tracking-[0.18em] text-studio-white uppercase hover:bg-broadcast-red"
          >
            <span>Proposer une intervention</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}