import { clamp, height, place } from "./layout";

const sat = (v) => clamp(v, 0, 1);
const mix = (a, b, t) => a + (b - a) * t;
const eye = 2.15,
  cameraZ = 4.25,
  pitch = -0.25,
  goalZ = -6.38,
  spot = -0.85;
export const lens = (ratio) => clamp(ratio * 3.54, 0.72, 2.18);
// Intersect a screen ray with the plane of the goal.
export function aimAt(sx, sy, ratio) {
  const z = lens(ratio),
    v = (1 - 2 * sy) / z,
    d = cameraZ - goalZ;
  const c = Math.cos(pitch),
    s = Math.sin(pitch);
  return {
    x: clamp(((2 * sx - 1) * ratio * d) / (z * (c - v * s)), -3.2, 3.2),
    y: clamp(eye + (d * (s + v * c)) / (c - v * s), 0.16, 3.2),
  };
}
function keeper(shot, time) {
  const x = shot?.x || 0,
    y = shot?.y ?? 1;
  const dir = Math.sign(x),
    wide = sat(Math.abs(x) / 1.45);
  const t = sat((time - 0.095) / 0.34),
    land = sat((time - 0.5) / 0.32);
  const reach = t * (1 - 0.34 * land);
  const angle = -dir * wide * (t * 1.29 + land * 0.22);
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const dx = dir * wide * (0.98 * t + 0.27 * land);
  const dy = mix(
    0.84 + (0.28 * Math.sin(t * Math.PI) + clamp(y - 1.36, -0.61, 0.43) * t) * wide,
    0.83 - 0.57 * wide,
    land,
  );
  const joint = (u, v, z) => [dx + u * c - v * s, dy + u * s + v * c, -5.99 + z];
  const hips = joint(0, 0, 0),
    neck = joint(0, 0.51, 0),
    head = joint(0, 0.69, 0.03);
  const limbs = [-1, 1].map((k) => {
    const push = k * dir * wide;
    const ankle = joint(0.32 * k, -0.73 + reach * (0.11 + 0.16 * push), 0.03 + 0.18 * push * t);
    ankle[1] = Math.max(0.11, ankle[1]);
    const knee = joint(0.23 * k, -0.34 + 0.14 * push * t, 0.18);
    knee[1] = Math.max(0.15, knee[1]);
    const shoulder = joint(k * 0.17, 0.43, 0);
    const elbow = joint(k * 0.34, 0.22 + reach * 0.44, 0.14);
    const glove = joint(
      k * (0.44 - 0.22 * reach),
      0.08 + reach * (0.89 + clamp(y - 1, -0.46, 0.12)),
      0.26,
    );
    glove[1] = Math.max(0.12, glove[1]);
    elbow[1] = Math.max(0.13, elbow[1]);
    return { knee, ankle, shoulder, elbow, glove };
  });
  return { hips, neck, head, limbs };
}
function flight(shot, t) {
  const { x, y, duration } = shot;
  return [x * t, mix(0.155, y, t) + 4.905 * duration ** 2 * t * (1 - t), mix(spot, goalZ, t)];
}
function nearSegment(point, a, b, r) {
  const v = b.map((n, i) => n - a[i]),
    p = point.map((n, i) => n - a[i]);
  const dot = (a, b) => a.reduce((sum, n, i) => sum + n * b[i], 0);
  const t = sat(dot(v, p) / dot(v, v));
  return Math.hypot(...p.map((n, i) => n - v[i] * t)) < r + 0.13;
}
// Sample independently of display refresh rate, including gloves ahead of the line.
export function kick(target, ms) {
  const shot = {
    ...target,
    duration: clamp(0.28 + ms * 0.00048, 0.32, 0.68),
    start: performance.now(),
    hit: 1,
  };
  for (let i = 75; i <= 100; i++) {
    const t = i / 100,
      b = flight(shot, t),
      g = keeper(shot, t * shot.duration);
    if (
      nearSegment(b, g.hips, g.head, 0.17) ||
      g.limbs.some((l) =>
        [
          [g.hips, l.knee],
          [l.knee, l.ankle],
          [l.shoulder, l.elbow],
          [l.elbow, l.glove],
        ].some(([a, c]) => nearSegment(b, a, c, 0.096)),
      )
    ) {
      return { ...shot, result: "Saved", hit: t };
    }
  }
  const side = Math.abs(shot.x);
  shot.result =
    side > 2.49 || shot.y > 2.52 ? "Miss" : side > 2.12 || shot.y > 2.15 ? "Woodwork" : "Goal";
  return shot;
}
function drawKeeper(m, g) {
  const ink = 0x172034,
    amber = 0xff9423,
    skin = 0x9e5535;
  const limb = (a, b, r, color, end = r) => m.rod(a, b, r, color, 7, 0, 1, end);
  limb(g.hips, g.neck, 0.16, amber, 0.218);
  limb(g.limbs[0].shoulder, g.limbs[1].shoulder, 0.105, amber);
  limb(
    g.limbs[0].shoulder.map((n, i) => (i === 2 ? n + 0.19 : n)),
    g.limbs[1].shoulder.map((n, i) => (i === 2 ? n + 0.19 : n)),
    0.023,
    ink,
  );
  limb(g.neck, g.head, 0.09, skin);
  m.ball(...g.head, 0.145, skin, 9);
  const [x, y, z] = g.head;
  m.ball(x, y + 0.074, z - 0.025, 0.134, 0x231916, 8);
  for (const side of [-1, 1]) m.ball(x + 0.056 * side, y + 0.012, z + 0.131, 0.015, ink, 4);
  for (const l of g.limbs) {
    limb(g.hips, l.knee, 0.115, ink, 0.096);
    limb(l.knee, l.ankle, 0.083, 0xf28a26, 0.052);
    m.box(...l.ankle, 0.145, 0.12, 0.255, ink);
    limb(l.shoulder, l.elbow, 0.092, amber, 0.076);
    limb(l.elbow, l.glove, 0.075, ink, 0.054);
    m.ball(...l.glove, 0.114, 0xfff7d8, 7);
  }
}
export function matchCamera(match, now, ratio) {
  const shot = match.shot;
  const elapsed = shot ? (now - shot.start) / 1000 : 0;
  const time = elapsed - 0.82,
    run = sat(elapsed / 0.82);
  const actor = {
    ...place(4),
    x: 4.6 - mix(clamp(ratio * 0.89, 0.41, 0.78), 0.107, run),
    z: mix(1.04, spot + 0.45, run),
    phase: run * 2.5 * Math.PI,
    stride: shot ? sat(-time * 6) * sat(elapsed * 8) : 0,
    kick: shot ? time : -1,
  };
  const follow = shot && !match.reduced ? sat(time / 0.78) : 0;
  const pan = follow * follow * (3 - 2 * follow);
  return {
    ...place(4),
    x: 4.6 + pan * (shot?.x ?? 0) * 0.22,
    z: cameraZ - pan * 2.1,
    eye: eye + 0.34 * pan,
    pitch,
    zoom: lens(ratio),
    actor,
    match: { shot, time },
    clock: elapsed,
    day: true,
    opening: 1,
  };
}
export function football(m, p) {
  const { shot, time } = p.match || {};
  m.group(4.6, height(p), 0, 0, () => {
    let b = [0, 0.155, spot];
    if (p.match) {
      const g = keeper(shot, time);
      drawKeeper(m, g);
      m.cylinder(g.hips[0], 0.033, -5.97, 0.39, 0.004, 0x183f30);

      if (shot) {
        const t = clamp(time / shot.duration, 0, shot.hit);
        b = flight(shot, t);
        const after = Math.max(0, time - shot.duration * shot.hit);
        const bounce = shot.result === "Saved" || shot.result === "Woodwork";
        b[2] += bounce ? after * 3.3 : -Math.min(shot.result === "Miss" ? 1.04 : 0.3, after * 4);
        b[0] *= 1 - (bounce ? 0.41 : 0) * after;
        const fall = Math.sqrt((b[1] - 0.15) / 4.905);
        b[1] =
          after < fall
            ? b[1] - 4.905 * after ** 2
            : 0.15 + Math.max(0, (after - fall) * (2.1 - 4.905 * (after - fall)));
      }
    }
    const [x, y, z] = b;
    m.cylinder(x, 0.035, z, 0.14, 0.004, 0x183e2e);
    m.ball(x, y, z, 0.13, 0xfffbed, 10);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + z * 7;
      m.ball(x, y + 0.112 * Math.sin(a), z + 0.112 * Math.cos(a), 0.036, 0x182237, 5);
    }
    for (const s of [-1, 1]) m.ball(x + s * 0.113, y, z, 0.037, 0x182237, 5);
  });
}
