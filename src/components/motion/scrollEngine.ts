// =====================================================================
// Tiny scroll engine shared by all scroll animations on the site.
// One scroll listener + one requestAnimationFrame for every element,
// so the page stays smooth even with many animated blocks.
// =====================================================================

type Subscriber = () => void;

const subscribers = new Set<Subscriber>();
let ticking = false;
let listening = false;

function runAll() {
  ticking = false;
  subscribers.forEach((fn) => fn());
}

function requestRun() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(runAll);
  }
}

export function subscribeScroll(fn: Subscriber) {
  subscribers.add(fn);

  if (!listening && typeof window !== "undefined") {
    window.addEventListener("scroll", requestRun, { passive: true });
    window.addEventListener("resize", requestRun);
    listening = true;
  }

  requestRun();
  return () => {
    subscribers.delete(fn);
  };
}

// ---------- small math helpers ----------

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

// Maps value from range [a, b] to [0, 1], clamped
export function range(value: number, a: number, b: number) {
  return clamp((value - a) / (b - a));
}

export function mix(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

// Soft ease so motion starts and ends gently
export function ease(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Progress of an element passing through the screen:
// 0 = its top touches the bottom of the screen
// 1 = its bottom touches the top of the screen
export function elementProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return clamp((vh - rect.top) / (vh + rect.height));
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
