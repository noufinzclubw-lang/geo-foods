/** Frame-sequence player: WebP frames on a canvas, never video.currentTime. */
type Counts = { d: number; m: number };
const progress: Record<string, number> = {};
export const filmProgress = (name: string) => progress[name] ?? 0;

const WINDOW = 10; // decoded frames kept each side of the playhead; every 8th frame is always kept

export function createFilm(canvas: HTMLCanvasElement, name: string, counts: Counts) {
  const ctx = canvas.getContext("2d")!;
  const set = window.innerWidth < 768 ? "m" : "d";
  const total = counts[set];
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  let blobs: (Blob | undefined)[] = [];
  const bitmaps = new Map<number, ImageBitmap>();
  const decoding = new Set<number>();
  let abort: AbortController | null = null;
  let target = 0, drawn = -1;

  const isKey = (i: number) => i % 8 === 0;
  function paint(force = false) {
    let best = -1;
    for (const i of bitmaps.keys()) if (best < 0 || Math.abs(i - target) < Math.abs(best - target)) best = i;
    if (best < 0 || (best === drawn && !force)) return;
    const b = bitmaps.get(best)!;
    const s = Math.max(canvas.width / b.width, canvas.height / b.height);
    ctx.drawImage(b, (canvas.width - b.width * s) / 2, (canvas.height - b.height * s) / 2, b.width * s, b.height * s);
    drawn = best;
  }
  async function decode(i: number) {
    const blob = blobs[i];
    if (!blob || bitmaps.has(i) || decoding.has(i)) return;
    const owner = abort;
    decoding.add(i);
    try {
      const b = await createImageBitmap(blob);
      if (owner !== abort || !abort) return b.close();
      bitmaps.set(i, b);
      paint();
    } catch { /* a broken frame: the nearest one is shown instead */ } finally { decoding.delete(i); }
  }
  function focus() {
    for (const [i, b] of bitmaps) if (!isKey(i) && Math.abs(i - target) > WINDOW + 4) { b.close(); bitmaps.delete(i); }
    for (let d = 0; d <= WINDOW; d++) { void decode(target + d); void decode(target - d); }
  }
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    paint(true);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  return {
    load() {
      if (abort) return;
      const own = (abort = new AbortController());
      const all = Array.from({ length: total }, (_, i) => i);
      const queue = saveData ? [0] : [...all.filter(isKey), ...all.filter((i) => !isKey(i))];
      const keys = queue.filter(isKey).length;
      let done = 0;
      const worker = async () => {
        while (queue.length && !own.signal.aborted) {
          const i = queue.shift()!;
          try {
            const res = await fetch(`/frames/${name}/${set}/${String(i + 1).padStart(4, "0")}.webp`, { signal: own.signal });
            if (!res.ok) continue;
            const blob = await res.blob();
            if (own.signal.aborted) return;
            blobs[i] = blob;
            if (isKey(i) || Math.abs(i - target) <= WINDOW) await decode(i);
          } catch { /* aborted or offline */ } finally {
            if (isKey(i)) progress[name] = Math.min(1, ++done / keys);
          }
        }
      };
      void worker().then(() => {});
      for (let k = 0; k < 5; k++) void worker();
    },
    draw(p: number) {
      const next = Math.round(p * (total - 1));
      if (next === target && drawn === target) return;
      target = next;
      paint();
      focus();
    },
    release() {
      abort?.abort();
      abort = null;
      blobs = [];
      bitmaps.forEach((b) => b.close());
      bitmaps.clear();
      drawn = -1; // the last picture stays on the canvas
    },
    destroy() { this.release(); ro.disconnect(); },
  };
}
