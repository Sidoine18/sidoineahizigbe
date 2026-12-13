import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BRAND, PRIMARY_NAV, SOCIAL_LINKS } from "@/data/navigation";
import { CONTACT_INFO } from "@/data/media";

export function BroadcastFooter() {
  return (
    <footer className="border-t border-ivory/10 bg-graphite text-ivory">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-20 xl:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Personal signature */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-8 w-1 bg-copper" />
              <span className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Sidoine Ahizigbe
              </span>
            </div>
            <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-copper uppercase">
              {BRAND.signature}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-soft-gray">
              Site personnel de {BRAND.founder}, étudiant en fin de licence Froid &amp;
              Climatisation (UNSTIM), entrepreneur technologique et fondateur de KONFORTECH BÉNIN,
              basé à {BRAND.location}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/konfortech"
                className="inline-flex items-center gap-2 border border-ivory/20 px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-ivory uppercase transition-colors hover:border-copper hover:text-copper"
              >
                <span>Découvrir KONFORTECH BÉNIN</span>
              </Link>
              <a
                href={BRAND.konfortechUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-cobalt px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-copper"
              >
                <span>konfortechbenin.online</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-[11px] tracking-[0.2em] text-copper uppercase">
              Navigation
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-baseline gap-2 text-sm text-ivory/85 transition-colors hover:text-copper"
                  >
                    <span className="font-mono text-[10px] text-soft-gray">{item.code}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct channels */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] tracking-[0.2em] text-copper uppercase">
              Canaux directs
            </h2>
            <div className="mt-5 space-y-2.5 text-sm text-ivory/85">
              <p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="transition-colors hover:text-copper"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="transition-colors hover:text-copper"
                >
                  {CONTACT_INFO.phone}
                </a>
              </p>
              <p className="text-soft-gray">{CONTACT_INFO.location}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-ivory/20 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-soft-gray uppercase transition-colors hover:border-copper hover:text-ivory"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/15 pt-6 font-mono text-[11px] tracking-[0.16em] text-soft-gray uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 SIDOINE AHIZIGBE — SITE PERSONNEL</span>
          <span>ABOMEY · ZOU · BÉNIN</span>
        </div>
      </div>
    </footer>
  );
}