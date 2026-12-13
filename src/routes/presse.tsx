import { createFileRoute } from "@tanstack/react-router";
import { Copy, Download } from "lucide-react";
import { toast } from "sonner";
import { CONTACT_INFO, OFFICIAL_BIOS, PRESS_ASSETS } from "@/data/media";
import { BRAND } from "@/data/navigation";

export const Route = createFileRoute("/presse")({
  head: () => ({
    meta: [
      { title: "Ressources Presse & Biographies — Sidoine Ahizigbe" },
      {
        name: "description",
        content:
          "Biographies officielles, portrait haute définition, CV et visuels projets de Sidoine Ahizigbe pour la presse et les organisateurs d'événements.",
      },
      { property: "og:title", content: "Ressources Presse — Sidoine Ahizigbe" },
      {
        property: "og:description",
        content: "Portrait officiel, CV et biographies de Sidoine Ahizigbe pour les organisateurs et la presse.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PressePage,
});

function PressePage() {
  const copyBio = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`Biographie (${label}) copiée.`);
    } catch {
      toast.error("Impossible de copier le texte.");
    }
  };

  return (
    <div className="bg-midnight text-studio-white">
      <header className="border-b border-border">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:py-20 xl:px-10">
          <p className="font-mono text-[11px] tracking-[0.24em] text-editorial-gold uppercase">
            RUBRIQUE 07 · KIT PRESSE &amp; RESSOURCES MÉDIAS
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold tracking-[0.03em] uppercase sm:text-7xl">
            Espace Presse
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            Biographies officielles vérifiées, photographies haute définition et documents de
            référence destinés aux journalistes, organisateurs et partenaires.
          </p>
        </div>
      </header>

      {/* Official biographies */}
      <section className="border-b border-border bg-midnight-elevated">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:py-20 xl:px-10">
          <h2 className="font-display text-3xl font-bold tracking-[0.04em] uppercase">
            Biographies officielles
          </h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {[
              { label: "Format court", text: OFFICIAL_BIOS.short },
              { label: "Format intermédiaire", text: OFFICIAL_BIOS.medium },
              { label: "Format complet", text: OFFICIAL_BIOS.long },
            ].map((bio) => (
              <div
                key={bio.label}
                className="flex flex-col justify-between border border-border bg-midnight p-6"
              >
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-editorial-gold uppercase">
                    {bio.label}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-studio-white/85">{bio.text}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyBio(bio.label, bio.text)}
                  className="mt-6 inline-flex w-fit items-center gap-2 border border-border px-3.5 py-2 font-mono text-[11px] tracking-[0.16em] text-studio-white uppercase transition-colors hover:border-broadcast-red hover:bg-broadcast-red"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copier le texte</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloadable press assets */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:py-20 xl:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] text-broadcast-red uppercase">
              TÉLÉCHARGEMENTS DIRECTS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[0.04em] uppercase">
              Ressources disponibles
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            Contact presse :{" "}
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-editorial-gold hover:underline">
              {CONTACT_INFO.email}
            </a>
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {PRESS_ASSETS.map((asset) => (
            <div
              key={asset.id}
              className="flex flex-col justify-between border border-border bg-midnight-elevated p-6"
            >
              <div>
                {asset.previewUrl && (
                  <div className="mb-5 aspect-[16/9] overflow-hidden border border-border bg-midnight">
                    <img
                      src={asset.previewUrl}
                      alt={asset.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase">
                  <span className="text-editorial-gold">{asset.category}</span>
                  <span className="text-muted-foreground">{asset.format}</span>
                </div>
                <h3 className="mt-2 font-editorial text-2xl text-studio-white">{asset.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{asset.description}</p>
              </div>
              <div className="mt-6">
                <a
                  href={asset.url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-broadcast-red px-4 py-2.5 font-mono text-[11px] tracking-[0.18em] text-studio-white uppercase hover:bg-broadcast-red/90"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Télécharger</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
          Identité de marque : <strong className="text-studio-white">{BRAND.name}</strong> —{" "}
          {BRAND.signature}
        </div>
      </section>
    </div>
  );
}