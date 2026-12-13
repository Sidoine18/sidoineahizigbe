import { Link } from "@tanstack/react-router";
import { TICKER_ITEMS } from "@/data/news";

export function NewsTicker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-label="Bandeau d'actualité"
      className="relative flex items-center overflow-hidden border-y border-border bg-midnight-elevated"
    >
      <div className="z-10 flex shrink-0 items-center gap-2.5 bg-broadcast-red px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.2em] text-studio-white uppercase sm:px-6">
        <span className="h-1.5 w-1.5 bg-studio-white" />
        <span>ÉDITION</span>
      </div>

      <div className="relative flex-1 overflow-hidden py-2.5">
        <div className="ticker-track items-center gap-10 pr-10">
          {items.map((item, index) => (
            <Link
              key={`${item.label}-${index}`}
              to="/actualites"
              className="flex shrink-0 items-center gap-3 whitespace-nowrap text-xs text-studio-white/90 transition-colors hover:text-editorial-gold sm:text-sm"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-editorial-gold uppercase">
                {item.label}
              </span>
              <span className="text-border">—</span>
              <span>{item.text}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}