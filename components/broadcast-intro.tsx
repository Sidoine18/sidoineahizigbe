import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND } from "@/data/navigation";

const SESSION_KEY = "sidoine_ahizigbe_intro_seen_v2";

export function BroadcastIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem(SESSION_KEY) === "1") {
      return;
    }
    setVisible(true);
    const isMobile = window.innerWidth < 768;
    const durationMs = isMobile ? 2400 : 3800;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      setVisible(false);
    }, durationMs);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSkip = () => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(SESSION_KEY, "1");
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Ouverture du site personnel de Sidoine Ahizigbe"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-graphite text-ivory select-none"
        >
          {/* Subtle copper horizon line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 0.85, 0.3] }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px origin-left bg-copper/60"
          />

          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-ivory/15 px-6 py-4 font-mono text-[11px] tracking-[0.2em] text-soft-gray uppercase md:px-10">
            <div className="flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 bg-copper" />
              <span>{BRAND.location}</span>
            </div>
            <button
              type="button"
              onClick={handleSkip}
              className="border border-ivory/25 px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] text-ivory transition-colors hover:border-copper hover:bg-copper hover:text-graphite"
            >
              PASSER
            </button>
          </div>

          {/* Center typographic reveal */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-copper uppercase"
            >
              <span className="h-px w-8 bg-copper" />
              <span>PORTRAIT & PARCOURS</span>
              <span className="h-px w-8 bg-copper" />
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.5, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl font-bold tracking-tight text-ivory sm:text-6xl md:text-7xl"
              >
                Sidoine <span className="font-editorial font-normal italic text-copper">Ahizigbe</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-mono text-xs tracking-[0.18em] text-soft-gray uppercase sm:text-sm"
            >
              {BRAND.signature}
            </motion.p>
          </div>

          {/* Bottom progress rule */}
          <div className="relative z-10 border-t border-ivory/15 px-6 py-4 md:px-10">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-soft-gray uppercase">
              <span>FROID & CLIMATISATION · WEB · INNOVATION</span>
              <span>KONFORTECH BÉNIN</span>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 3.2, ease: "linear" }}
              className="mt-3 h-0.5 origin-left bg-cobalt"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}