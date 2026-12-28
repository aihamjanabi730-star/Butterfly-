export interface ProcessedButterfly {
  id: string;
  fullUrl: string;
  leftUrl: string;
  rightUrl: string;
  bodyUrl: string;
  aspect: number;
}

const cache = new Map<string, ProcessedButterfly>();
const inflight = new Map<string, Promise<ProcessedButterfly>>();

function isBgCandidate(r: number, g: number, b: number): boolean {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max - min;
  // Pure white / ultra-light neutral studio backdrop
  return min > 214 && max > 228 && sat < 28;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Flood-fill removes the outer solid white studio background starting strictly
 * from the image edges so white marginal pearl spots inside the wings stay
 * 100% intact, then slices cleanly into left wing, right wing, and central thorax.
 */
export async function processButterflyCutout(
  id: string,
  src: string
): Promise<ProcessedButterfly> {
  const hit = cache.get(id);
  if (hit) return hit;

  const existing = inflight.get(id);
  if (existing) return existing;

  const promise = (async () => {
    const img = await loadImage(src);
    const maxW = 680;
    const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) {
      throw new Error('Canvas 2D unavailable');
    }

    ctx.drawImage(img, 0, 0, w, h);
    const imageData = ctx.getImageData(0, 0, w, h);
    const data = imageData.data;

    // BFS connected flood fill from all 4 outer edges
    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0;
    let tail = 0;

    const push = (idx: number) => {
      if (visited[idx]) return;
      const p = idx * 4;
      if (!isBgCandidate(data[p], data[p + 1], data[p + 2])) return;
      visited[idx] = 1;
      queue[tail++] = idx;
    };

    for (let x = 0; x < w; x++) {
      push(x);
      push((h - 1) * w + x);
    }
    for (let y = 1; y < h - 1; y++) {
      push(y * w);
      push(y * w + (w - 1));
    }

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % w;
      const y = (idx - x) / w;

      if (x > 0) push(idx - 1);
      if (x < w - 1) push(idx + 1);
      if (y > 0) push(idx - w);
      if (y < h - 1) push(idx + w);
    }

    // Clear visited background pixels & apply gentle 2px de-halo feather at boundary
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        const p = idx * 4;
        if (visited[idx]) {
          data[p + 3] = 0;
        } else {
          // Check if adjacent to transparent background for silky anti-aliased cutout
          const nearBg =
            (x > 0 && visited[idx - 1]) ||
            (x < w - 1 && visited[idx + 1]) ||
            (y > 0 && visited[idx - w]) ||
            (y < h - 1 && visited[idx + w]);
          if (nearBg) {
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            const sat = Math.max(r, g, b) - Math.min(r, g, b);
            if (lum > 188 && sat < 45) {
              const t = Math.max(0, Math.min(1, (242 - lum) / 54));
              data[p + 3] = Math.round(data[p + 3] * t * t);
              // Slightly darken bright edge pixels to eliminate white studio fringe
              data[p] = Math.round(r * (0.45 + 0.55 * t));
              data[p + 1] = Math.round(g * (0.45 + 0.55 * t));
              data[p + 2] = Math.round(b * (0.45 + 0.55 * t));
            }
          }
        }
      }
    }

    // Second pass removes lingering near-white pixels touching newly cleared transparent halo
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        const p = idx * 4;
        if (data[p + 3] === 0) continue;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const sat = Math.max(r, g, b) - Math.min(r, g, b);
        if (lum > 215 && sat < 24) {
          const touchClear =
            data[(idx - 1) * 4 + 3] < 40 ||
            data[(idx + 1) * 4 + 3] < 40 ||
            data[(idx - w) * 4 + 3] < 40 ||
            data[(idx + w) * 4 + 3] < 40;
          if (touchClear) {
            data[p + 3] = 0;
          }
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);

    // Full isolated thumbnail PNG (compact width for fast rendering)
    const thumbCanvas = document.createElement('canvas');
    thumbCanvas.width = 240;
    thumbCanvas.height = Math.round((240 * h) / w);
    const tCtx = thumbCanvas.getContext('2d');
    tCtx?.drawImage(canvas, 0, 0, thumbCanvas.width, thumbCanvas.height);
    const fullUrl = thumbCanvas.toDataURL('image/png');

    const midX = Math.floor(w / 2);

    // Left half wing (anchored cleanly at right edge = midline)
    const leftCanvas = document.createElement('canvas');
    leftCanvas.width = midX;
    leftCanvas.height = h;
    const lCtx = leftCanvas.getContext('2d');
    lCtx?.drawImage(canvas, 0, 0, midX, h, 0, 0, midX, h);
    const leftUrl = leftCanvas.toDataURL('image/png');

    // Right half wing (anchored cleanly at left edge = midline)
    const rightW = w - midX;
    const rightCanvas = document.createElement('canvas');
    rightCanvas.width = rightW;
    rightCanvas.height = h;
    const rCtx = rightCanvas.getContext('2d');
    rCtx?.drawImage(canvas, midX, 0, rightW, h, 0, 0, rightW, h);
    const rightUrl = rightCanvas.toDataURL('image/png');

    // Narrow central thorax & antennae strip rendered steady between hinged wings
    const bodyHalfW = Math.round(w * 0.055);
    const bodyCanvas = document.createElement('canvas');
    bodyCanvas.width = bodyHalfW * 2;
    bodyCanvas.height = h;
    const bCtx = bodyCanvas.getContext('2d');
    bCtx?.drawImage(
      canvas,
      midX - bodyHalfW,
      0,
      bodyHalfW * 2,
      h,
      0,
      0,
      bodyHalfW * 2,
      h
    );
    const bodyUrl = bodyCanvas.toDataURL('image/png');

    const result: ProcessedButterfly = {
      id,
      fullUrl,
      leftUrl,
      rightUrl,
      bodyUrl,
      aspect: w / h,
    };

    cache.set(id, result);
    inflight.delete(id);
    return result;
  })();

  inflight.set(id, promise);
  return promise;
}
