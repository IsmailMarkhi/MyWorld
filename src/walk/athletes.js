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
function torso(m, hips, neck, keeper) {
  const shirt = keeper ? orange : green;
  const axis = unit(add(neck, hips, -1)),
    side = unit(cross(axis, [0, 0, 1])),
    front = cross(side, axis);
  const pt = (x, t, z) => add(add(between(hips, neck, t), side, x), front, z);
  shape(
    m,
    hips,
    neck,
    ink,
    [
      [-0.14, 0.08, 0.08],
      [0.02, 0.166, 0.113],
      [0.15, 0.143, 0.106],
    ],
    12,
  );
  shape(
    m,
    hips,
    neck,
    shirt,
    [
      [0.035, 0.157, 0.109],
      [0.08, 0.162, 0.116],
      [0.12, 0.154, 0.107],
      [0.18, 0.16, 0.111],
      [0.27, 0.147, 0.1],
      [0.48, 0.158, 0.105],
      [0.72, 0.192, 0.128],
      [0.86, 0.208, 0.114],
      [0.93, 0.17, 0.099],
      [1, 0.076, 0.068],
      [1.02, 0.065, 0.063, keeper ? ink : gold],
    ],
    14,
  );
  if (!keeper) {
    // Curve the printed back around the shoulder blades.
    for (let j = 0; j < 4; j++) {
      const x = j * 0.068 - 0.136,
        r = x + 0.068;
      const point = (u, t) => pt(u, t, 0.138 - 1.85 * u * u);
      m.quad(
        point(x, 0.84),
        point(r, 0.84),
        point(r, 0.29),
        point(x, 0.29),
        0xffffff,
        13,
        0.18 + (j + 1) * 0.16,
        0.29,
        1,
        0.705,
        0.18 + j * 0.16,
      );
    }
  }
  for (const k of [-1, 1]) {
    m.rod(pt(k * 0.072, 0.995, 0.014), pt(k * 0.19, 0.882, 0.034), 0.009, keeper ? ink : gold, 4);
    m.rod(pt(k * 0.15, 0.16, 0.043), pt(k * 0.177, 0.7, 0.048), 0.006, keeper ? ink : 0x198777, 4);
  }
}
function head(m, base, center, skin, keeper) {
  const top = add(center, unit(add(center, base, -1)), 0.132);
  shape(m, base, center, skin, [
    [-0.25, 0.072],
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
function leg(m, hip, knee, ankle, skin, keeper, tilt = 0) {
  const sock = keeper ? orange : green;
  shape(m, hip, knee, skin, [
    [-0.1, 0.074],
    [0.2, 0.089],
    [0.62, 0.078],
    [0.9, 0.056],
    [1.06, 0.055],
  ]);
  shape(m, hip, knee, ink, [
    [-0.11, 0.084, 0.095],
    [0.27, 0.099, 0.107],
    [0.55, 0.092, 0.097],
    [0.594, 0.093, 0.097, gold],
    [0.61, 0.08],
  ]);
  shape(m, knee, ankle, sock, [
    [-0.055, 0.051],
    [0.12, 0.053, 0.057, skin],
    [0.16, 0.056, 0.06],
    [0.2, 0.055, 0.059, gold],
    [0.38, 0.058, 0.064],
    [0.65, 0.042, 0.047],
    [0.92, 0.031, 0.037],
    [1.04, 0.034],
  ]);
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
function arm(m, shoulder, elbow, wrist, skin, keeper) {
  shape(m, shoulder, elbow, skin, [
    [-0.16, 0.027],
    [0, 0.068],
    [0.3, 0.063],
    [0.8, 0.046],
    [1.05, 0.041],
  ]);
  shape(m, shoulder, elbow, keeper ? orange : green, [
    [-0.19, 0.015],
    [0.05, 0.075],
    [0.45, 0.073],
    [0.61, 0.069],
    [0.66, 0.067, 0.067, keeper ? ink : gold],
  ]);
  shape(m, elbow, wrist, keeper ? ink : skin, [
    [-0.06, 0.039],
    [0.23, 0.049],
    [0.78, 0.031],
    [1, 0.027],
  ]);
  const end = add(wrist, unit(add(wrist, elbow, -1)), keeper ? 0.152 : 0.107);
  shape(m, wrist, end, keeper ? 0xfff7db : skin, [
    [-0.13, 0.03],
    [0.25, keeper ? 0.063 : 0.039],
    [0.72, keeper ? 0.058 : 0.036],
    [1, 0.009],
  ]);
  if (keeper) m.ball(...add(wrist, [0.041, 0.035, 0.025]), 0.03, 0xfff7db, 5);
}
export function drawKeeper(m, g) {
  const skin = 0x9c5334;
  torso(m, g.hips, g.neck, true);
  head(m, g.neck, g.head, skin, true);
  g.limbs.forEach((l, i) => {
    leg(
      m,
      add(g.hips, unit(add(g.limbs[1].shoulder, g.limbs[0].shoulder, -1)), i ? 0.086 : -0.086),
      l.knee,
      l.ankle,
      skin,
      true,
    );
    arm(m, l.shoulder, l.elbow, l.glove, skin, true);
  });
}
// World-space ankle tracks hold the planted boot still as the pelvis moves past it.
const left = [
  [-1, 1.17, 0],
  [-0.63, 1.17, 0],
  [-0.49, 1.11, 0.16],
  [-0.33, 0.29, 0],
  [-0.22, 0.29, 0],
  [-0.14, 0.12, 0.12],
  [-0.04, -0.73, 0],
  [1.4, -0.73, 0],
];
const right = [
  [-1, 0.92, 0],
  [-0.79, 0.92, 0],
  [-0.67, 0.88, 0.135],
  [-0.55, 0.66, 0],
  [-0.43, 0.66, 0],
  [-0.32, 0.69, 0.2],
  [-0.21, 0.09, 0.105],
  [-0.13, 0.16, 0.33],
  [-0.07, -0.025, 0.22],
  [0, -0.61, 0.028],
  [0.135, -1.26, 0.46],
  [0.26, -1.14, 0.28],
  [0.49, -0.98, 0],
  [1.4, -0.98, 0],
];
function track(keys, t) {
  for (let i = 1; i < keys.length; i++) {
    const [end, z, h] = keys[i],
      [start, a, b] = keys[i - 1];
    if (t <= end) {
      const u = ease((t - start) / (end - start));
      return [mix(a, z, u), mix(b, h, u)];
    }
  }
  return keys.at(-1).slice(1);
}
export function striker(m, p) {
  const t = p.kick,
    run = clamp((t + 0.82) / 0.82, 0, 1),
    drive = ease((t + 0.26) / 0.25) * (1 - ease((t - 0.1) / 0.42));
  const swing = Math.sin(run * 4 * Math.PI) * Math.sin(run * Math.PI);
  const skin = 0xae684b;
  const hip = [p.x, 0.943 - 0.053 * drive + 0.027 * Math.sin(run * 6 * Math.PI), p.z];
  const neck = add(hip, [
    -0.063 * drive,
    0.54,
    -0.052 - 0.096 * Math.sin(run * Math.PI) - 0.065 * drive,
  ]);
  m.group(0, height(p), 0, 0, () => {
    torso(m, hip, neck, false);
    head(m, neck, add(neck, [0, 0.145, -0.044]), skin, false);
    for (const s of [-1, 1]) {
      const [z, h] = track(s === 1 ? right : left, t);
      // Lateral movement also happens only during the airborne part of each step.
      const approach =
        s === 1
          ? 0.41 * ease((t + 0.79) / 0.24) + 0.59 * ease((t + 0.43) / 0.38)
          : 0.54 * ease((t + 0.63) / 0.3) + 0.46 * ease((t + 0.22) / 0.18);
      const ankle = [4.6 + (s === 1 ? 0 : -0.235) - (1 - approach) * (p.start - 0.112), 0.112 + h, z];
      const root = add(hip, [s * 0.092, 0, 0]);
      const axis = unit(add(ankle, root, -1));
      const bend = unit(cross([1, 0, 0], axis));
      const length = Math.hypot(...add(ankle, root, -1));
      const knee = add(
        between(root, ankle, 0.5),
        bend,
        Math.sqrt(Math.max(0.001, 0.442 ** 2 - length ** 2 / 4)),
      );
      leg(m, root, knee, ankle, skin, false, Math.min(0.75, h * 1.7));
      m.cylinder(ankle[0], 0.033, z, 0.113, 0.003, 0x183f30, 0, 0.84);
      const shoulder = add(neck, [s * 0.193, -0.078, s * (0.055 * swing + 0.055 * drive)]);
      const elbow = add(shoulder, [
        s * (0.057 + 0.149 * drive),
        -0.278 + 0.105 * drive,
        0.065 + s * (0.158 * swing + 0.132 * drive),
      ]);
      const hand = add(elbow, [
        s * (0.129 * drive - 0.016),
        -0.19 + 0.144 * Math.abs(swing),
        -0.172 + 0.21 * s * drive,
      ]);
      arm(m, shoulder, elbow, hand, skin, false);
    }
  });
}
