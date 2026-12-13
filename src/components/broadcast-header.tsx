import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRAND, PRIMARY_NAV } from "@/data/navigation";

export function BroadcastHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

  const isKonfortech = pathname.startsWith("/konfortech");

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        isKonfortech
          ? "border-konfortech-navy/15 bg-konfortech-ice/95 text-konfortech-navy"
          : "border-border bg-ivory/95 text-graphite"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 xl:px-10">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3"
          aria-label="Sidoine Ahizigbe — Accueil"
        >
          <span
            className={`flex h-7 w-1 transition-all group-hover:w-2 ${
              isKonfortech ? "bg-konfortech-blue" : "bg-cobalt"
            }`}
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
              Sidoine Ahizigbe
            </span>
            <span className="mt-0.5 font-mono text-[9px] tracking-[0.2em] text-muted-foreground uppercase">
              Abomey · Bénin
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 xl:flex">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative px-2.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                  active
                    ? isKonfortech
                      ? "text-konfortech-blue"
                      : "text-cobalt"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    className={`absolute inset-x-2.5 -bottom-[18px] h-[2px] ${
                      isKonfortech ? "bg-konfortech-blue" : "bg-cobalt"
                    }`}
                  />
                )}
              </Link>
            );
          })}
          <a
            href={BRAND.konfortechUrl}
            target="_blank"
            rel="noreferrer"
            className="ml-3 inline-flex items-center gap-1 border border-konfortech-navy/25 bg-konfortech-navy px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-konfortech-blue"
          >
            <span>Site KONFORTECH</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex items-center gap-2 border border-border px-3 py-2 font-mono text-[11px] tracking-[0.16em] uppercase xl:hidden"
        >
          <span>{menuOpen ? "Fermer" : "Menu"}</span>
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-border bg-graphite px-4 py-6 text-ivory xl:hidden">
          <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-copper uppercase">
            {BRAND.signature}
          </p>
          <nav aria-label="Navigation mobile" className="flex flex-col divide-y divide-ivory/10">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-baseline justify-between py-3 font-display text-xl font-bold ${
                    active ? "text-copper" : "text-ivory"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-soft-gray">{item.code}</span>
                </Link>
              );
            })}
          </nav>
          <a
            href={BRAND.konfortechUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-cobalt px-4 py-3 font-mono text-xs tracking-[0.16em] text-ivory uppercase"
          >
            <span>Visiter konfortechbenin.online</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}