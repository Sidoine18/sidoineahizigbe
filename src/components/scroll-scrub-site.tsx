import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Native scrolling owns every timeline; no wheel interception or animation clock.
export function ScrollScrubSite({ children, routeKey }: { children: ReactNode; routeKey: string }) {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      element.dataset["scrollScrub"] = "active";
      const owned = new Map<HTMLElement, gsap.core.Tween>();
      const pageProgress = ScrollTrigger.create({
        id: "site-page-progress",
        start: 0,
        end: () => Math.max(1, ScrollTrigger.maxScroll(window)),
        onUpdate: (trigger) => {
          element.dataset["scrollProgress"] = trigger.progress.toFixed(4);
          if (bar.current) bar.current.style.transform = `scaleX(${trigger.progress})`;
        },
      });
      const mountTargets = () => {
        for (const [target, tween] of owned) {
          if (!element.contains(target)) {
            tween.scrollTrigger?.kill();
            tween.revert();
            owned.delete(target);
          }
        }
        const explicit = Array.from(element.querySelectorAll<HTMLElement>("[data-scroll-kind]"));
        const candidates = Array.from(element.querySelectorAll<HTMLElement>(
          "main h1, main h2, main figure, main li, main section > div > *, main .divide-y > *, main article > div > *, footer .grid > *",
        )).filter((target) => !target.closest(".journey, [data-scroll-kind], form, [role='dialog']") && target.offsetHeight > 0 && target.offsetHeight < window.innerHeight * 0.9);
        const targets = [...explicit, ...candidates.filter((target) => !candidates.some((parent) => parent !== target && parent.contains(target)))];
        for (const target of targets) {
          if (owned.has(target)) continue;
          const kind = target.dataset["scrollKind"] ?? "slide";
          const strength = Number(target.dataset["scrollStrength"] ?? 32);
          const direction = target.dataset["scrollDirection"];
          const from = kind === "parallax" ? { y: -strength, scale: 1.08 }
            : kind === "line" ? { scaleY: 0, transformOrigin: "top" }
            : kind === "expand" ? { scale: 0.94, opacity: 0.55 }
            : { x: direction === "left" ? -24 : direction === "right" ? 24 : 0, y: direction ? 0 : 28, z: -140, rotationX: direction ? 0 : 14, rotationY: direction === "left" ? 18 : direction === "right" ? -18 : 0, transformPerspective: 1000, opacity: 0.35 };
          const to = kind === "parallax" ? { y: strength, scale: 1.08 }
            : kind === "line" ? { scaleY: 1 }
            : { x: 0, y: 0, z: 0, rotationX: 0, rotationY: 0, scale: 1, opacity: 1 };
          const tween = gsap.fromTo(target, from, {
            ...to,
            ease: "none",
            scrollTrigger: {
              id: "site-scroll-item",
              trigger: kind === "parallax" || kind === "line" ? target.parentElement : target,
              start: "top bottom",
              end: kind === "parallax" ? "bottom top" : kind === "line" ? "bottom 45%" : "top 65%",
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (trigger) => { target.dataset["scrubProgress"] = trigger.progress.toFixed(4); },
            },
          });
          target.dataset["scrubProgress"] = (tween.scrollTrigger?.progress ?? 0).toFixed(4);
          owned.set(target, tween);
        }
      };
      let frame = 0;
      const refresh = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => { mountTargets(); ScrollTrigger.refresh(); });
      };
      mountTargets();
      const observer = new MutationObserver(refresh);
      observer.observe(element, { childList: true, subtree: true });
      element.addEventListener("load", refresh, true);
      window.addEventListener("resize", refresh);
      void document.fonts.ready.then(() => { if (element.dataset["scrollScrub"] === "active") refresh(); });
      refresh();
      return () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        element.removeEventListener("load", refresh, true);
        window.removeEventListener("resize", refresh);
        pageProgress.kill();
        for (const [target, tween] of owned) {
          tween.scrollTrigger?.kill();
          tween.revert();
          delete target.dataset["scrubProgress"];
        }
        delete element.dataset["scrollScrub"];
        delete element.dataset["scrollProgress"];
        if (bar.current) bar.current.style.transform = "scaleX(0)";
      };
    });
    return () => media.revert();
  }, [routeKey]);

  return (
    <div ref={root} className="relative isolate flex min-h-screen flex-col bg-ivory/40 text-graphite">
      <div className="site-scroll-track" aria-hidden="true"><div ref={bar} /></div>
      {children}
    </div>
  );
}