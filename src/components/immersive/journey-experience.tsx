import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Layers3, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TIMELINE_MILESTONES } from '@/data/timeline';
import { BRAND } from '@/data/navigation';
import type { JourneyDriver, ScenePalette } from './journey-scene';

const JourneyScene = lazy(() => import('./journey-scene'));

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override componentDidCatch() { this.props.onFailure(); }
  override render() { return this.state.failed ? null : this.props.children; }
}

function cssPalette(): ScenePalette {
  const style = getComputedStyle(document.documentElement);
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d');
  const color = (token: string) => {
    if (!ctx) return '';
    ctx.fillStyle = style.getPropertyValue(token).trim();
    ctx.fillRect(0, 0, 1, 1);
    const pixel = ctx.getImageData(0, 0, 1, 1).data;
    return `#${Array.from(pixel.slice(0, 3)).map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  };
  return { graphite: color('--graphite'), elevated: color('--graphite-elevated'), ivory: color('--ivory'), copper: color('--copper'), cobalt: color('--cobalt'), gray: color('--soft-gray') };
}

export function JourneyExperience() {
  const root = useRef<HTMLDivElement>(null);
  const driver = useRef<JourneyDriver>({ progress: 0 });
  const [palette, setPalette] = useState<ScenePalette | null>(null);
  const [animated, setAnimated] = useState(false);
  const [supported, setSupported] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  const markFailed = useCallback(() => { setFailed(true); setAnimated(false); }, []);

  useEffect(() => {
    const test = document.createElement('canvas');
    const gl = test.getContext('webgl2') || test.getContext('webgl');
    const available = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    setSupported(available);
    setPalette(cssPalette());
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setAnimated(available && !motion.matches);
    const change = () => setAnimated(available && !motion.matches);
    motion.addEventListener('change', change);
    return () => motion.removeEventListener('change', change);
  }, []);

  const useScene = animated && supported && !failed;
  useEffect(() => {
    if (!useScene || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const element = root.current;
    const identity = element.querySelector<HTMLElement>('[data-identity]');
    const path = element.querySelector<HTMLElement>('[data-path]');
    const progressBar = element.querySelector<HTMLElement>('[data-progress-bar]');
    const number = element.querySelector<HTMLElement>('[data-chapter-number]');
    if (!identity || !path) return;
    let lastChapter = -1;
    const ctx = gsap.context(() => {
      gsap.set(path, { autoAlpha: 0, y: 35 });
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: element, start: 'top top+=64', end: 'bottom bottom', scrub: 0.65, invalidateOnRefresh: true },
        onUpdate: () => {
          const p = driver.current.progress;
          element.dataset['journeyProgress'] = p.toFixed(4);
          document.dispatchEvent(new Event('journey-progress'));
          if (progressBar) progressBar.style.transform = `scaleX(${p})`;
          const chapter = p < 0.5 ? 0 : 1;
          if (chapter !== lastChapter) {
            identity.inert = chapter === 1;
            path.inert = chapter === 0;
            identity.setAttribute('aria-hidden', String(chapter === 1));
            path.setAttribute('aria-hidden', String(chapter === 0));
            if (number) number.textContent = chapter === 0 ? '01 — IDENTITÉ' : '02 — PARCOURS';
            lastChapter = chapter;
          }
        },
      });
      timeline.to(driver.current, { progress: 1, duration: 1, ease: 'none' }, 0)
        .to(identity, { autoAlpha: 0, y: -45, duration: 0.17, ease: 'none' }, 0.24)
        .to(path, { autoAlpha: 1, y: 0, duration: 0.2, ease: 'none' }, 0.53);
      ScrollTrigger.refresh();
    }, element);
    return () => {
      ctx.revert();
      driver.current.progress = 0;
      identity.inert = false; path.inert = false;
      identity.removeAttribute('aria-hidden'); path.removeAttribute('aria-hidden');
    };
  }, [useScene]);

  const goToPath = () => {
    if (!root.current) return;
    const start = root.current.offsetTop - 64;
    const travel = root.current.offsetHeight - (window.innerHeight - 64);
    window.scrollTo({ top: start + travel * 0.78, behavior: 'smooth' });
  };

  return (
    <>
      <div ref={root} className={`journey ${useScene ? 'journey--animated' : 'journey--still'}`} data-journey-progress="0">
        <div className="journey-stage" data-scene-ready={ready && useScene ? 'true' : undefined}>
          <div className="journey-visual" aria-hidden="true">
            {useScene && palette && (
              <SceneBoundary onFailure={markFailed}>
                <Suspense fallback={null}><JourneyScene driver={driver} palette={palette} onReady={markReady} onFailure={markFailed} /></Suspense>
              </SceneBoundary>
            )}
            {(!useScene || !ready) && <img src="/images/hero.jpg" alt="" className="journey-fallback" />}
          </div>
          <div className="journey-topline">
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-copper" />ABOMEY, BÉNIN</span>
            {supported && !failed && (
              <Button variant="ghost" size="icon" onClick={() => { setAnimated((value) => !value); setReady(false); }} aria-label={useScene ? 'Désactiver les animations' : 'Activer les animations'} title={useScene ? 'Désactiver les animations' : 'Activer les animations'} className="border border-ivory/20 text-ivory hover:bg-ivory/10 hover:text-ivory">
                {useScene ? <Pause /> : <Layers3 />}
              </Button>
            )}
          </div>
          <div className="journey-copy" data-identity>
            <p className="journey-eyebrow">ENTREPRENEURIAT · TECHNOLOGIE · INNOVATION</p>
            <h1 className="journey-name">Sidoine<br /><span>Ahizigbe.</span></h1>
            <p className="journey-signature">Beyond the Headlines.<br /><em>Building Tomorrow.</em></p>
            <p className="journey-description">Je conçois des solutions qui connectent le froid, la technologie et l’innovation.</p>
            <Button asChild variant="outline" className="journey-cta border-ivory/25 bg-graphite/75 text-ivory hover:bg-ivory hover:text-graphite">
              <Link to="/projets">Découvrir mes projets <ArrowUpRight /></Link>
            </Button>
          </div>
          {useScene && (
            <div className="journey-copy journey-path" data-path>
              <p className="journey-eyebrow">02 / PARCOURS</p>
              <h2 className="journey-path-title">Du savoir<br /><em>au terrain.</em></h2>
              <p className="journey-description">Une formation scientifique, l’ingénierie du froid et l’envie d’entreprendre.</p>
              <div className="journey-milestone"><span>2024 — 2027 · EN COURS</span><p>Froid &amp; Climatisation</p><small>UNSTIM · Abomey</small></div>
              <Button asChild variant="outline" className="journey-cta border-ivory/25 bg-graphite/75 text-ivory hover:bg-ivory hover:text-graphite"><Link to="/parcours">Tout mon parcours <ArrowUpRight /></Link></Button>
            </div>
          )}
          <div className="journey-bottomline">
            <div><span data-chapter-number>01 — IDENTITÉ</span><p>FONDATEUR DE KONFORTECH BÉNIN</p></div>
            {useScene && <Button variant="ghost" size="icon" onClick={goToPath} aria-label="Découvrir le chapitre Parcours" title="Parcours" className="h-11 w-11 rounded-full border border-ivory/25 text-ivory hover:bg-ivory/10 hover:text-ivory"><ArrowDown /></Button>}
            <span className="journey-endmark">SIDOINE / AHIZIGBE</span>
          </div>
          {useScene && <div className="journey-progress"><div data-progress-bar /></div>}
        </div>
      </div>
      <section className="ivory-band border-b border-border" aria-labelledby="path-heading">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5"><p className="font-mono text-xs text-cobalt">02 / LES ÉTAPES</p><h2 id="path-heading" className="mt-5 font-display text-4xl font-semibold sm:text-5xl">Construire.<br /><span className="font-editorial font-normal italic text-copper">Et avancer.</span></h2><p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">Du CEG Avogbanna à l’UNSTIM, jusqu’à la création de KONFORTECH BÉNIN.</p></div>
            <ol className="divide-y divide-border border-t border-border lg:col-span-7">
              {TIMELINE_MILESTONES.map((step) => <li key={step.chapter} className="grid gap-2 py-5 sm:grid-cols-[150px_1fr]"><span className="font-mono text-xs leading-relaxed text-cobalt">{step.period}</span><div><h3 className="text-lg font-semibold">{step.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.organization}</p></div></li>)}
            </ol>
          </div>
        </div>
      </section>
      <section className="dark-band">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-16 lg:grid-cols-12 lg:px-12 lg:py-24">
          <div className="lg:col-span-5"><p className="font-mono text-xs text-copper">EXPLORER</p><h2 className="mt-5 font-editorial text-4xl sm:text-5xl">La suite de l’histoire.</h2></div>
          <div className="divide-y divide-ivory/15 border-t border-ivory/15 lg:col-span-7">
            {([
              ['03', 'Projets & innovations', '/projets'],
              ['04', 'Expériences & moments marquants', '/experiences'],
              ['05', 'KONFORTECH BÉNIN', '/konfortech'],
              ['06', 'Contact & collaborations', '/contact'],
            ] as const).map(([number, title, to]) => <Button key={to} asChild variant="ghost" className="h-auto w-full justify-between rounded-none px-0 py-6 text-ivory hover:bg-transparent hover:text-copper"><Link to={to}><span className="flex min-w-0 items-center gap-4"><span className="font-mono text-xs text-copper">{number}</span><span className="whitespace-normal text-left text-lg sm:text-xl">{title}</span></span><ArrowRight /></Link></Button>)}
            <a href={BRAND.konfortechUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-soft-gray hover:text-ivory">Site officiel KONFORTECH BÉNIN <ArrowUpRight className="size-4" /></a>
          </div>
        </div>
      </section>
    </>
  );
}
