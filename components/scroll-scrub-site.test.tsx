import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  fromTo: vi.fn(), kill: vi.fn(), revertTween: vi.fn(), killPage: vi.fn(),
  reduced: false, teardown: undefined as undefined | (() => void),
}));
vi.mock("gsap", () => ({ default: {
  registerPlugin: vi.fn(),
  fromTo: mocks.fromTo,
  matchMedia: () => ({
    add: (_query: string, callback: () => () => void) => { if (!mocks.reduced) mocks.teardown = callback(); },
    revert: () => { mocks.teardown?.(); mocks.teardown = undefined; },
  }),
} }));
vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: {
  create: () => ({ kill: mocks.killPage }), maxScroll: () => 1000, refresh: vi.fn(),
} }));
import { ScrollScrubSite } from "./scroll-scrub-site";

beforeEach(() => {
  mocks.reduced = false;
  mocks.fromTo.mockReset();
  mocks.kill.mockClear();
  mocks.revertTween.mockClear();
  mocks.killPage.mockClear();
  mocks.fromTo.mockImplementation(() => ({ scrollTrigger: { kill: mocks.kill, progress: 0 }, revert: mocks.revertTween }));
  Object.defineProperty(document, "fonts", { configurable: true, value: { ready: Promise.resolve() } });
});
afterEach(cleanup);

describe("Site-wide scroll scrub", () => {
  it("ties cinematic motion directly to reversible scroll rather than a timed playback", () => {
    render(<ScrollScrubSite routeKey="/experiences"><main><div data-scroll-kind="slide">Moment</div></main></ScrollScrubSite>);
    expect(mocks.fromTo).toHaveBeenCalledWith(expect.any(HTMLElement), expect.any(Object), expect.objectContaining({
      ease: "none", scrollTrigger: expect.objectContaining({ scrub: true, start: "top bottom", end: "top 65%" }),
    }));
  });
  it("removes the previous page's timelines when navigation changes", () => {
    const { rerender, unmount } = render(<ScrollScrubSite routeKey="/experiences"><div data-scroll-kind="expand">Moment</div></ScrollScrubSite>);
    rerender(<ScrollScrubSite routeKey="/konfortech"><div data-scroll-kind="expand">Entreprise</div></ScrollScrubSite>);
    expect(mocks.kill).toHaveBeenCalledTimes(1);
    expect(mocks.revertTween).toHaveBeenCalledTimes(1);
    expect(mocks.killPage).toHaveBeenCalledTimes(1);
    unmount();
    expect(mocks.killPage).toHaveBeenCalledTimes(2);
  });
  it("leaves content static without creating timelines when reduced motion is requested", () => {
    mocks.reduced = true;
    render(<ScrollScrubSite routeKey="/contact"><main><div data-scroll-kind="slide">Contact</div></main></ScrollScrubSite>);
    expect(mocks.fromTo).not.toHaveBeenCalled();
  });
});