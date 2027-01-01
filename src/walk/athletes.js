import kit from "./kit.json";
import strike from "./strike.json";
import dive from "./dive.json";
import { clamp, height } from "./layout";

const mix = (a, b, t) => a + (b - a) * t;
const add = (p, v, t = 1) => [p[0] + v[0] * t, p[1] + v[1] * t, p[2] + v[2] * t];
const unit = (v) => v.map((n) => n / (Math.hypot(...v) || 1));
const cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
const between = (a, b, t) => add(a, add(b, a, -1), t);
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => smooth(clamp(t, 0, 1));
const ink = 0x112438,
  gold = 0xfad580,
  green = 0x0e6258,
  orange = 0xf39119;
const circles = new Map();
// A continuous surface of elliptical sections around a bone. Radii are in metres.
function shape(m, a, b, color, rows, n = 8) {
  const up = unit(add(b, a, -1));
  const right = unit(cross(up, Math.abs(up[2]) > 0.97 ? [0, 1, 0] : [0, 0, 1]));
  const front = cross(right, up);
  if (!circles.has(n))
    circles.set(
      n,
      Array.from({ length: n }, (_, i) => {
        const u = (i * 2 * Math.PI) / n;
        return [Math.sin(u), Math.cos(u)];
      }),
    );
  const circle = circles.get(n);
  let last;
  for (const [t, w, d = w, tint = color] of rows) {
    const center = between(a, b, t);
    const ring = circle.map(([x, z]) => add(add(center, right, w * x), front, d * z));
    if (last)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const light = 0.81 + 0.21 * circle[i][1] - 0.16 * circle[i][0] + 0.1 * t;
        m.quad(ring[i], ring[j], last[j], last[i], tint, 0, 1, 1, light);
      }
    last = ring;
  }
}
function head(m, base, center, skin, keeper) {
  const top = add(center, unit(add(center, base, -1)), 0.132);
  shape(m, base, center, skin, [
    [-0.11, 0.058],
    [0.36, 0.059],
    [0.7, 0.074],
  ]);
  shape(
    m,
    base,
    top,
    skin,
    [
      [0.18, 0.033, 0.057],
      [0.28, 0.072, 0.085],
      [0.44, 0.087, 0.103],
      [0.66, 0.092, 0.106],
      [0.83, 0.073, 0.086],
      [0.93, 0.01],
    ],
    10,
  );
  shape(
    m,
    base,
    top,
    0x211919,
    [
      [keeper ? 0.59 : 0.36, 0.078, 0.096],
      [0.61, 0.094, 0.111],
      [0.78, 0.095, 0.108],
      [0.92, 0.064, 0.078],
      [1, 0.004, 0.003],
    ],
    12,
  );
  for (const s of [-1, 1]) {
    m.ball(...add(center, [s * 0.088, -0.014, 0]), 0.019, skin, 5);
    if (keeper) m.ball(...add(center, [s * 0.036, 0.005, 0.096]), 0.009, ink, 4);
  }
}
function boot(m, ankle, keeper, tilt) {
  const dir = keeper ? 1 : -1;
  const heel = add(ankle, [0, -0.025, -dir * 0.068]);
  const toe = add(ankle, [0, -0.047 + 0.155 * Math.sin(tilt), dir * 0.198 * Math.cos(tilt)]);
  shape(
    m,
    heel,
    toe,
    keeper ? ink : 0xe97737,
    [
      [0, 0.006],
      [0.12, 0.046, 0.051],
      [0.37, 0.051, 0.056],
      [0.53, 0.05, 0.045],
      [0.67, 0.048, 0.039, 0xffefcd],
      [0.88, 0.049, 0.035],
      [1, 0.003],
    ],
    8,
  );
}
function hand(m, elbow, wrist, skin, keeper) {
  const end = add(wrist, unit(add(wrist, elbow, -1)), keeper ? 0.152 : 0.107);
  shape(m, wrist, end, keeper ? 0xfff7db : skin, [
    [-0.13, 0.03],
    [0.25, keeper ? 0.063 : 0.039],
    [0.72, keeper ? 0.058 : 0.036],
    [1, 0.009],
  ]);
  if (keeper) m.ball(...add(wrist, [0.041, 0.035, 0.025]), 0.03, 0xfff7db, 5);
}
const bones = [
  [0, 1],
  [2, 3],
  [3, 4],
  [5, 6],
  [6, 7],
  [8, 9],
  [9, 10],
  [11, 12],
  [12, 13],
];
const uv = kit.uv.map(([x, y]) => [
  clamp(0.5 - x / 395, 0.01, 0.99),
  clamp(0.706 + (1455 - y) * 0.00085, 0.701, 0.997),
]);
function sample(keys, index, t) {
  const a = keys[index],
    b = keys[index + 1];
  return a.map((v, i) => v.map((n, j) => mix(n, b[i][j], t) * 0.001));
}
// Blend the measured takeoff and reach into the game-specific catch and landing.
export function captureDive(g, time, dir, wide) {
  const f = clamp((time + 0.17) * 47, 0, 30),
    i = Math.min(29, Math.floor(f));
  const pose = sample(dive, i, f - i);
  const weight = wide * ease((time + 0.12) / 0.22) * (1 - ease((time - 0.42) / 0.28));
  if (!weight) return g;
  function blend(pt, index, w) {
    const [x, y, z] = pose[index];
    const target = add(g.hips, [-dir * x, y, z]);
    const out = between(pt, target, weight * w);
    out[1] = Math.max(0.12, out[1]);
    return out;
  }
  g.neck = blend(g.neck, 1, 0.47);
  g.head = add(g.neck, unit(add(g.neck, g.hips, -1)), 0.17);
  g.limbs.forEach((l, j) => {
    const n = (dir < 0 ? j : 1 - j) * 6 + 2;
    l.knee = blend(l.knee, n + 1, 0.68);
    l.ankle = blend(l.ankle, n + 2, 0.62);
    l.shoulder = blend(l.shoulder, n + 3, 0.52);
    l.elbow = blend(l.elbow, n + 4, 0.64);
    l.glove = blend(l.glove, n + 5, 0.53);
  });
  return g;
}
function body(m, pose, keeper) {
  const front = [0, 0, keeper ? 1 : -1];
  const frames = bones.map(([a, b]) => {
    const base = pose[a],
      axis = add(pose[b], base, -1);
    const right = unit(cross(axis, front)),
      depth = unit(cross(right, axis));
    return [base, right, axis, depth];
  });
  function skin(v, k) {
    const [origin, r, u, d] = frames[v[k]];
    return add(add(add(origin, r, v[k + 1] * 0.00106), u, v[k + 2] * 0.001), d, v[k + 3] * 0.00104);
  }
  const points = kit.vertices.map((v) => {
    const a = skin(v, 0);
    const p = v.length > 5 ? between(a, skin(v, 5), v[4] * 0.01) : a;
    p[1] = Math.max(0.045, p[1]);
    return p;
  });
  const colors = keeper
    ? [0xa25d3c, orange, ink, orange, orange]
    : [0xb26e4e, green, ink, green, 0xffffff];
  for (const [a, b, c, id] of kit.faces) {
    const A = points[a],
      B = points[b],
      C = points[c];
    const n = unit(cross(add(B, A, -1), add(C, A, -1)));
    const lum = 0.92 - 0.105 * n[0] + 0.16 * n[1] + 0.14 * n[2];
    const print = id === 4 && !keeper;
    m.quad(
      A,
      B,
      C,
      C,
      colors[id],
      print ? 13 : 0,
      1,
      1,
      lum,
      0,
      0,
      print ? [uv[a], uv[b], uv[c]] : null,
    );
  }
  // Shoulder piping and sock cuffs follow the deformed skeleton.
  const trim = keeper ? ink : gold;
  const neck = pose[1];
  for (const j of [5, 11]) {
    const shoulder = pose[j];

    shape(m, pose[j - 2], pose[j - 1], trim, [
      [0.175, 0.057],
      [0.215, 0.056],
    ]);
    m.rod(add(neck, front, 0.052), add(shoulder, [0, 0.06, 0]), 0.012, trim, 5);
  }
  shape(
    m,
    pose[0],
    pose[1],
    trim,
    [
      [0.951, 0.084, 0.084],
      [0.985, 0.072, 0.077],
    ],
    12,
  );
  for (const i of [2, 8]) {
    const ankle = pose[i + 2];
    boot(m, ankle, keeper, clamp((ankle[1] - 0.15) * 1.7, 0, 0.9));
    hand(m, pose[i + 4], pose[i + 5], colors[0], keeper);
  }
}
// Project the photo-derived atlas region over the forehead, nose and jaw.
function likeness(m, base) {
  const rows = [
    [0.025, 0.046, 0.067],
    [0.14, 0.084, 0.098],
    [0.35, 0.097, 0.114],
    [0.48, 0.098, 0.115],
    [0.59, 0.094, 0.119],
    [0.7, 0.089, 0.107],
    [0.84, 0.079, 0.101],
    [0.96, 0.052, 0.088],
    [0.99, 0.026, 0.074],
  ];
  const point = (i, j) => {
    const [v, w, d] = rows[i],
      k = j / 7 - 1,
      a = k * 1.5;
    return add(base, [
      w * Math.sin(a),
      0.283 - v * 0.242,
      -d * Math.cos(a) - 0.02 * Math.exp(-k * k * 26 - (v - 0.59) ** 2 * 142),
    ]);
  };
  for (let i = 0; i < rows.length - 1; i++)
    for (let j = 0; j < 14; j++) {
      const u = (k) => 0.5 + 0.343 * Math.sin((k / 7 - 1) * 1.5);
      m.quad(
        point(i, j),
        point(i, j + 1),
        point(i + 1, j + 1),
        point(i + 1, j),
        0xffffff,
        13,
        u(j + 1),
        (rows[i + 1][0] - rows[i][0]) * 0.69,
        1.08,
        rows[i][0] * 0.69,
        u(j),
      );
    }
}
export function drawKeeper(m, g) {
  const pose = [g.hips, g.neck];
  const axis = unit(add(g.limbs[1].shoulder, g.limbs[0].shoulder, -1));
  g.limbs.forEach((l, i) =>
    pose.push(add(g.hips, axis, i ? 0.1 : -0.1), l.knee, l.ankle, l.shoulder, l.elbow, l.glove),
  );
  body(m, pose, true);
  head(m, g.neck, g.head, 0x9c5334, true);
}
export function striker(m, p) {
  const frame = clamp(139 + p.kick * 120, 40, 223);
  const times = strike.times;
  let i = 0;
  while (i < times.length - 2 && times[i + 1] < frame) i++;
  const pose = sample(strike.poses, i, (frame - times[i]) / (times[i + 1] - times[i]));
  const adjust = (0.895 - p.start) * (1 - ease((frame - 40) / 90));
  for (const v of pose) {
    v[0] += adjust;
    v[2] -= 0.33 * (1 - ease((frame - 40) / 85));
  }
  for (const j of [4, 10]) pose[j][1] = Math.max(0.115, pose[j][1]);
  m.group(4.6, height(p), 0, 0, () => {
    // The capture faces downfield. Transform anatomical left to mesh left.
    const root = [-p.start, 0.97, 1.06];
    const ready = [root, add(root, [0, 0.552, -0.045])];
    for (const k of [-1, 1]) {
      for (const offset of [
        [k * 0.11, -0.022, 0],
        [k * 0.142, -0.44, -0.064],
        [k * 0.148, -0.855, k * -0.06],
        [k * 0.196, 0.475, 0],
        [k * 0.247, 0.19, 0.06],
        [k * 0.248, -0.044, -0.063],
      ])
        ready.push(add(root, offset));
    }
    const weight = ease((frame - 40) / 27);
    for (let k = 0; k < pose.length; k++) pose[k] = between(ready[k], pose[k], weight);
    body(m, [pose[0], pose[1], ...pose.slice(8), ...pose.slice(2, 8)], false);
    for (const j of [4, 10]) m.cylinder(pose[j][0], 0.033, pose[j][2], 0.122, 0.003, 0x183f30, 0, 0.84);
    const neck = add(pose[1], [0, -0.008, 0]);
    head(m, neck, add(neck, [0, 0.151, 0.012]), 0xaf6b49, false);
    likeness(m, neck);
  });
}
