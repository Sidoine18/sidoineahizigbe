import { describe, expect, it } from 'vitest';
import { clampProgress, sampleJourney } from './journey-model';

describe('Scroll scrub choreography', () => {
  it('advances the camera through real depth when scrolling down', () => {
    expect(sampleJourney(0).camera.z).toBe(10.2);
    expect(sampleJourney(1).camera.z).toBe(-5);
    expect(sampleJourney(0.6).camera.z).toBeLessThan(sampleJourney(0.3).camera.z);
  });
  it('returns exactly to the same position when scrolling back', () => {
    const outbound = sampleJourney(0.3);
    sampleJourney(0.9);
    expect(sampleJourney(0.3)).toEqual(outbound);
  });
  it('stays still when scroll progress stays still', () => {
    expect(sampleJourney(0.5)).toEqual(sampleJourney(0.5));
    expect(sampleJourney(0.5).unfold).toBe(0.5);
  });
  it('clamps both ends so overscroll cannot jump the camera', () => {
    expect(clampProgress(-0.2)).toBe(0);
    expect(clampProgress(1.2)).toBe(1);
    expect(sampleJourney(-1)).toEqual(sampleJourney(0));
    expect(sampleJourney(2)).toEqual(sampleJourney(1));
  });
  it('uses a wider mobile camera without changing the scroll story', () => {
    expect(sampleJourney(0, true).camera.z).toBe(13.8);
    expect(sampleJourney(0.5, true).unfold).toBe(sampleJourney(0.5).unfold);
  });
});
