/** Pure, reversible choreography. No clock, browser, React or WebGL dependencies. */
export const JOURNEY_END = 1;
export const clampProgress = (value: number) => Math.max(0, Math.min(JOURNEY_END, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

export function sampleJourney(value: number, compact = false) {
  const progress = clampProgress(value);
  const passage = smooth(clampProgress((progress - 0.15) / 0.68));
  const unfold = smooth(clampProgress((progress - 0.25) / 0.5));
  return {
    progress,
    passage,
    unfold,
    camera: {
      x: mix(compact ? 0 : -0.8, compact ? 0 : 1.1, passage),
      y: mix(compact ? 2.5 : 2.1, 1.9, passage),
      z: mix(compact ? 13.8 : 10.2, compact ? -3.5 : -5, passage),
    },
    target: {
      x: mix(compact ? 0 : 0.5, compact ? 0 : 1.3, passage),
      y: mix(compact ? 2.2 : 1.5, 1.3, passage),
      z: mix(0, -15, passage),
    },
    portrait: {
      x: mix(compact ? 0 : 2.25, 4.8, passage),
      y: mix(compact ? 0 : 1.35, 1.1, passage),
      z: mix(0.2, -3.5, passage),
      rotation: mix(-0.12, -Math.PI / 2.5, passage),
    },
  };
}
