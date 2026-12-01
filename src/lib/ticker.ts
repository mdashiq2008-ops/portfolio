/** One shared requestAnimationFrame loop. Subscribers are removed on unmount, so nothing leaks. */
type Tick = (dt: number, time: number) => void;

const subscribers = new Set<Tick>();
let raf = 0;
let last = 0;

function loop(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  subscribers.forEach((fn) => fn(dt, now / 1000));
  raf = requestAnimationFrame(loop);
}

export function subscribe(fn: Tick): () => void {
  subscribers.add(fn);
  if (subscribers.size === 1) {
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0) cancelAnimationFrame(raf);
  };
}
