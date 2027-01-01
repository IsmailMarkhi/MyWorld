import { M } from "./materials";

export function mesh(stream) {
  let cursor = 0;
  const values = [];
  let pose = [0, 0, 0, 0, 1];
  const colors = new Map();
  const rgb = (hex) => {
    if (!colors.has(hex))
      colors.set(
        hex,
        [hex >> 16, (hex >> 8) & 255, hex & 255].map((c) => c / 255),
      );
    return colors.get(hex);
  };
  function world([x, y, z]) {
    const [a, b, c, s, t] = pose;
    return [a + x * t + z * s, b + y, c + z * t - x * s];
  }
  function group(x, y, z, angle, fn) {
    const old = pose,
      [s, t] = pose.slice(3);
    const sn = Math.sin(angle),
      cs = Math.cos(angle);
    pose = [...world([x, y, z]), s * cs + t * sn, t * cs - s * sn];
    fn();
    pose = old;
  }
  // Corners start at top left, clockwise. UV coordinates count repeats in the atlas.
  function quad(a, b, c, d, color, mat = 0, u = 1, v = 1, light = 1, offset = 0, startU = 0, customUV) {
    const [r, g, blue] = rgb(color);
    const pts = [world(a), world(b), world(c), world(d)];
    const uv = customUV ?? [
      [startU, offset],
      [u, offset],
      [u, v + offset],
      [startU, v + offset],
    ];
    for (const i of c === d ? [0, 1, 2] : [0, 1, 2, 0, 2, 3])
      if (stream) {
        const point = pts[i];
        stream[cursor++] = point[0];
        stream[cursor++] = point[1];
        stream[cursor++] = point[2];
        stream[cursor++] = uv[i][0];
        stream[cursor++] = uv[i][1];
        stream[cursor++] = r;
        stream[cursor++] = g;
        stream[cursor++] = blue;
        stream[cursor++] = mat;
        stream[cursor++] = light;
      } else values.push(...pts[i], ...uv[i], r, g, blue, mat, light);
  }
  function front(x, y, z, w, h, color, mat = 0, u = 1, v = 1, light = 1, offset = 0) {
    const l = x - w / 2,
      r = x + w / 2,
      t = y + h / 2,
      b = y - h / 2;
    quad([l, t, z], [r, t, z], [r, b, z], [l, b, z], color, mat, u, v, light, offset);
  }
  function floor(x, y, z, w, h, color, mat = 0, u = 1, v = 1, light = 1) {
    const l = x - w / 2,
      r = x + w / 2,
      t = z - h / 2,
      b = z + h / 2;
    quad([l, y, t], [r, y, t], [r, y, b], [l, y, b], color, mat, u, v, light);
  }
  function box(x, y, z, w, h, d, color, mat = 0, scale = 0, light = 1) {
    const l = x - w / 2,
      r = x + w / 2,
      t = y + h / 2,
      b = y - h / 2,
      f = z + d / 2,
      k = z - d / 2;
    const U = scale ? w / scale : 1,
      V = scale ? h / scale : 1,
      W = scale ? d / scale : 1;
    front(x, y, f, w, h, color, mat, U, V, light);
    front(x, y, k, w, h, color, mat, U, V, light * 0.86);
    quad([l, t, k], [l, t, f], [l, b, f], [l, b, k], color, mat, W, V, light * 0.76);
    quad([r, t, f], [r, t, k], [r, b, k], [r, b, f], color, mat, W, V, light * 0.88);
    floor(x, t, z, w, d, color, mat, U, W, light * 1.12);
    floor(x, b, z, w, d, color, mat, U, W, light * 0.65);
  }
  function rod(a, b, r, color, n = 7, mat = 0, light = 1, endRadius = r) {
    const norm = (v) => {
      const size = Math.hypot(...v) || 1;
      return v.map((k) => k / size);
    };
    const cross = ([x, y, z], [u, v, w]) => [y * w - z * v, z * u - x * w, x * v - y * u];
    const axis = norm(b.map((v, i) => v - a[i]));
    const u = norm(cross(axis, Math.abs(axis[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0])),
      v = cross(axis, u);
    const pt = (p, d, t) => p.map((k, i) => k + d * (u[i] * Math.cos(t) + v[i] * Math.sin(t)));
    for (let i = 0; i < n; i++) {
      const s = (2 * Math.PI * i) / n,
        t = (2 * Math.PI * (i + 1)) / n;
      const l = pt(a, r, s),
        m = pt(a, r, t),
        h = pt(b, endRadius, s),
        j = pt(b, endRadius, t);
      quad(h, j, m, l, color, mat, 1, 1, light * (0.88 + 0.13 * Math.cos(s + 0.5)));
      if (endRadius) quad(h, j, b, b, color, 0, 1, 1, light);
      if (r) quad(l, m, a, a, color, 0, 1, 1, light * 0.75);
    }
  }
  function cylinder(x, y, z, r, h, color, mat = 0, light = 1, top = r, n = r < 0.08 ? 5 : 10) {
    rod([x, y, z], [x, y + h, z], r, color, n, mat, light, top);
  }
  function ball(x, y, z, r, color, n = 10, light = 1) {
    const point = (a, b) => [
      x + r * Math.cos(a) * Math.cos(b),
      y + r * Math.sin(b),
      z + r * Math.sin(a) * Math.cos(b),
    ];
    for (let j = 0; j < n / 2; j++) {
      const v = (j * 2 * Math.PI) / n - Math.PI / 2,
        w = v + (2 * Math.PI) / n;
      for (let i = 0; i < n; i++) {
        const s = (2 * Math.PI * i) / n,
          t = (2 * Math.PI * (i + 1)) / n;
        quad(
          point(s, w),
          point(t, w),
          point(t, v),
          point(s, v),
          color,
          0,
          1,
          1,
          light * (0.91 + 0.2 * Math.sin(w) + 0.11 * Math.cos(s)),
        );
      }
    }
  }
  function ring(x, y, z, r, thickness, color, n = 32) {
    const pt = (a, d) => [x + d * Math.sin(a), y, z + d * Math.cos(a)];
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n,
        b = ((i + 1) * 2 * Math.PI) / n;
      quad(pt(a, r), pt(b, r), pt(b, r - thickness), pt(a, r - thickness), color);
    }
  }
  function panel(x, y, z, w, h, id) {
    box(x, y, z, w + 0.09, h + 0.08, 0.07, 0xb78848, M.wood);
    front(x, y, z + 0.037, w, h, 0xffffff, M.labels, 1, 0.12, 1.17, id / 8 + 0.002);
  }
  return {
    count: () => (stream ? cursor : values.length) / 10,
    group,
    quad,
    box,
    front,
    floor,
    rod,
    cylinder,
    ball,
    ring,
    panel,
    build: () => (stream ? stream.subarray(0, cursor) : new Float32Array(values)),
  };
}
