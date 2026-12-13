import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import type { ScenePalette } from './journey-scene';

const SiteSpaceScene = lazy(() => import('./site-space-scene'));

function resolve(): ScenePalette {
  const style = getComputedStyle(document.documentElement);
  const c = document.createElement('canvas'); c.width = c.height = 1;
  const ctx = c.getContext('2d');
  const color = (t: string) => {
    if (!ctx) return '#888888';
    ctx.fillStyle = style.getPropertyValue(t).trim(); ctx.fillRect(0, 0, 1, 1);
    return `#${Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)).map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  };
  return { graphite: color('--graphite'), elevated: color('--graphite-elevated'), ivory: color('--ivory'), copper: color('--copper'), cobalt: color('--cobalt'), gray: color('--soft-gray') };
}

/** Fixed 3D backdrop for every non-home page; skipped for reduced motion or missing WebGL. */
export function SiteSpace({ routeKey }: { routeKey: string }) {
  const [palette, setPalette] = useState<ScenePalette | null>(null);
  const [failed, setFailed] = useState(false);
  const fail = useCallback(() => setFailed(true), []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = document.createElement('canvas');
    if (!(t.getContext('webgl2') || t.getContext('webgl'))) return;
    setPalette(resolve());
  }, []);
  if (!palette || failed) return null;
  const seed = Array.from(routeKey).reduce((a, ch) => a + ch.charCodeAt(0), 0);
  return (
    <div aria-hidden="true" data-site-space="true" className="pointer-events-none fixed inset-0 -z-10 opacity-40">
      <Suspense fallback={null}><SiteSpaceScene palette={palette} seed={seed} onFailure={fail} /></Suspense>
    </div>
  );
}
