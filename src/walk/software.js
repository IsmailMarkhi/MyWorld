import { animate } from "./life";
import { makeAtlas } from "./materials";
import { buildRiad } from "./world";
import { clamp, height, rise } from "./layout";

// Canvas2D path for browsers without a usable WebGL context. Same geometry,
// collision model and camera. Clip in camera space before dividing by depth.
export function software(canvas, art) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw Error("No canvas");
  const atlas = makeAtlas(true, art),
    side = atlas.width,
    tileSize = side / 4;
  const tex = atlas.getContext("2d").getImageData(0, 0, side, side).data;
  const { vertices, ranges } = buildRiad();
  const near = 0.055;
  const input = new Float64Array(15),
    poly = new Float64Array(20);
  let w, h, image, depth, fx, fy;
  // Rasterize horizontal spans. Interpolate reciprocal depth and UV/depth.
  function triangle(a, b, c, base, red, green, blue) {
    const t = poly;
    if (t[a + 1] > t[b + 1]) {
      const k = b;
      b = a;
      a = k;
    }
    if (t[b + 1] > t[c + 1]) {
      const k = c;
      c = b;
      b = k;
    }
    if (t[a + 1] > t[b + 1]) {
      const k = b;
      b = a;
      a = k;
    }
    const y0 = t[a + 1],
      y1 = t[b + 1],
      y2 = t[c + 1];
    const first = Math.max(0, Math.ceil(y0)),
      end = Math.min(h, Math.ceil(y2));
    if (first >= end) return;
    const dy = y2 - y0,
      dx = t[c] - t[a],
      u = (y1 - y0) / dy;
    const span = t[b] - t[a] - dx * u;
    if (Math.abs(span) < 0.001) return;
    const dz = t[c + 2] - t[a + 2],
      ds = t[c + 3] - t[a + 3],
      dt = t[c + 4] - t[a + 4];
    const zx = (t[b + 2] - t[a + 2] - dz * u) / span,
      sx = (t[b + 3] - t[a + 3] - ds * u) / span,
      tx = (t[b + 4] - t[a + 4] - dt * u) / span;
    const pixels = image.data;
    for (let y = first; y < end; y++) {
      const q = (y - y0) / dy,
        x0 = t[a] + dx * q;
      const x1 =
        y < y1
          ? t[a] + ((t[b] - t[a]) * (y - y0)) / (y1 - y0)
          : t[b] + ((t[c] - t[b]) * (y - y1)) / (y2 - y1);
      const left = Math.max(0, Math.ceil(Math.min(x0, x1))),
        right = Math.min(w, Math.ceil(Math.max(x0, x1)));
      let z = t[a + 2] + q * dz + (left - x0) * zx,
        s = t[a + 3] + q * ds + (left - x0) * sx,
        r = t[a + 4] + q * dt + (left - x0) * tx;
      for (let i = y * w + left, stop = y * w + right; i < stop; i++, z += zx, s += sx, r += tx) {
        if (z <= depth[i]) continue;
        depth[i] = z;
        const d = tileSize / z;
        const j =
          base +
          4 * ((Math.floor(s * d) & (tileSize - 1)) + side * (Math.floor(r * d) & (tileSize - 1)));
        const k = i * 4;
        pixels[k] = tex[j] * red;
        pixels[k + 1] = tex[j + 1] * green;
        pixels[k + 2] = tex[j + 2] * blue;
      }
    }
  }
  function draw(p) {
    if (w !== canvas.width || h !== canvas.height) {
      w = canvas.width;
      h = canvas.height;
      image = ctx.createImageData(w, h);
      depth = new Float32Array(w * h);
    }
    fx = fy = h * 0.5 * (p.zoom ?? clamp((w / h) * 0.84, 0.81, 1.26));
    depth.fill(0);
    image.data.fill(0);
    const floor = height(p),
      eye = floor + p.eye,
      sy = Math.sin(p.yaw),
      cy = Math.cos(p.yaw),
      sp = Math.sin(p.pitch),
      cp = Math.cos(p.pitch);
    const live = animate(p);
    for (const range of [...ranges, { level: p.level, start: 0, count: live.length / 10, live: true }]) {
      const v = range.live ? live : vertices;
      if ((p.match && range.level !== 2) || Math.abs(range.level - floor / rise) >= 1.02) continue;
      for (let i = range.start * 10, end = i + range.count * 10; i < end; i += 30) {
        let mask = 31;
        for (let k = 0; k < 15; k += 5) {
          const j = i + k * 2,
            x = v[j] - p.x,
            y = v[j + 1] - eye,
            z = v[j + 2] - p.z,
            f = x * sy - z * cy;
          const X = (x * cy + z * sy) * fx,
            Y = (sp * f - cp * y) * fy,
            Z = cp * f + sp * y;
          mask &=
            (Z < near ? 1 : 0) |
            (X < -w * 0.5 * Z ? 2 : 0) |
            (X > w * 0.5 * Z ? 4 : 0) |
            (Y < -h * 0.5 * Z ? 8 : 0) |
            (Y > h * 0.5 * Z ? 16 : 0);
          input[k] = X;
          input[k + 1] = Y;
          input[k + 2] = Z;
          input[k + 3] = v[j + 3];
          input[k + 4] = v[j + 4];
        }
        if (mask) continue;
        let n = 0;
        for (let j = 0, prev = 10; j < 15; prev = j, j += 5) {
          const z = input[j + 2],
            last = input[prev + 2];
          if (last < near !== z < near) {
            const t = (near - last) / (z - last);
            for (let k = 0; k < 5; k++)
              poly[n++] = input[prev + k] + t * (input[j + k] - input[prev + k]);
          }
          if (z >= near) for (let k = 0; k < 5; k++) poly[n++] = input[j + k];
        }
        for (let j = 0; j < n; j += 5) {
          const iz = 1 / poly[j + 2];
          poly[j] = w * 0.5 - 0.5 + poly[j] * iz;
          poly[j + 1] = h * 0.5 - 0.5 + poly[j + 1] * iz;
          poly[j + 2] = iz;
          poly[j + 3] *= iz;
          poly[j + 4] *= iz;
        }
        const tile = v[i + 8],
          base = 4 * tileSize * ((tile % 4) + Math.floor(tile / 4) * side);
        const warm = !p.day && range.level !== 2 && v[i + 9] < 1.55,
          light = v[i + 9] * (p.day ? (tile === 8 ? 1.42 : 1.08) : 1);
        const red = v[i + 5] * light * (warm ? 1.14 : 0.89),
          green = v[i + 6] * light * (warm ? 0.94 : 0.92),
          blue = v[i + 7] * light * (warm ? 0.77 : 1);
        triangle(0, 5, 10, base, red, green, blue);
        if (n === 20) triangle(0, 10, 15, base, red, green, blue);
      }
    }
    ctx.putImageData(image, 0, 0);
  }
  return {
    draw,
    dispose() {
      image = depth = null;
    },
    software: true,
  };
}
