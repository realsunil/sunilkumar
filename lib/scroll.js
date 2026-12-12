// Shared, mutable scroll state read by the 3D scene every frame (no React re-renders).
export const SECTIONS_VH = { hero: 100, about: 100, work: 450, stack: 200, contact: 100 };
export const TOTAL_VH = 850; // total height (950vh) minus one viewport
export const OFFSETS = { home: 0, about: 100, work: 200, stack: 650, experience: 750, contact: 850 };
// [scroll position in vh, camera z]. Projects segment is linear so panel focus maps exactly.
export const CAMERA_KEYS = [[0, 6], [100, 6], [200, -2], [550, -38], [650, -60], [750, -60], [850, -84]];
export const PANEL_GAP = 4.5, PANEL_START = -8;

export const scroll = { p: 0, lenis: null, active: 0 };
export const vhNow = () => scroll.p * TOTAL_VH;
export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const camZ = (vh) => {
  for (let i = 1; i < CAMERA_KEYS.length; i++) {
    const [v1, z1] = CAMERA_KEYS[i], [v0, z0] = CAMERA_KEYS[i - 1];
    if (vh <= v1) return z0 + (z1 - z0) * clamp01((vh - v0) / (v1 - v0));
  }
  return CAMERA_KEYS[CAMERA_KEYS.length - 1][1];
};

const subs = new Set();
export const setActive = (i) => { if (scroll.active !== i) { scroll.active = i; subs.forEach((f) => f()); } };
export const subscribeActive = (f) => { subs.add(f); return () => subs.delete(f); };
export const getActive = () => scroll.active;

export const scrollToVh = (vh) => {
  const y = (vh / 100) * window.innerHeight;
  if (scroll.lenis) scroll.lenis.scrollTo(y, { duration: 2 });
  else window.scrollTo({ top: y, behavior: 'smooth' });
};
