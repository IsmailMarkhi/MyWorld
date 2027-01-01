import { captureDive, drawKeeper } from "./athletes";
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
  const pushOff = sat((time + 0.13) / 0.21) * (1 - sat((time - 0.08) / 0.15));
  const raw = sat((time - 0.08) / 0.38);
  const t = raw * raw * (3 - 2 * raw),
    land = sat((time - 0.5) / 0.32);
  const reach = t * (1 - 0.34 * land);
  const angle = -dir * wide * (t * 1.29 + land * 0.22);
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const dx = dir * wide * (0.98 * t + 0.27 * land);
  const dy = mix(
    0.84 - 0.092 * pushOff + (0.28 * Math.sin(t * Math.PI) + clamp(y - 1.36, -0.61, 0.43) * t) * wide,
    0.81 - 0.55 * wide,
    land,
  );
  const joint = (u, v, z) => [dx + u * c - v * s, dy + u * s + v * c, -5.99 + z];
  const hips = joint(0, 0, 0),
    neck = joint(0, 0.54, 0.095 * (1 - t)),
    head = joint(0, 0.71, 0.045 + 0.13 * (1 - t));
  const limbs = [-1, 1].map((k) => {
    const push = k * dir * wide;
    const ankle = joint(
      (0.3 + 0.07 * pushOff) * k,
      -0.73 + 0.09 * pushOff + reach * (0.085 - 0.07 * push),
      0.03 + 0.18 * push * t,
    );
    ankle[1] = Math.max(0.11, ankle[1]);
    const knee = joint(0.22 * k, -0.35 + 0.085 * push * t, 0.21 + 0.11 * pushOff);
    knee[1] = Math.max(0.15, knee[1]);
    const shoulder = joint(k * 0.195, 0.46, 0.08 * (1 - t));
    const elbow = joint(k * 0.35, 0.21 + reach * 0.5, 0.125);
    const glove = joint(
      k * (0.425 - 0.19 * reach),
      0.065 + reach * (0.91 + clamp(y - 1, -0.46, 0.12)),
      0.32 - 0.13 * t,
    );
    glove[1] = Math.max(0.12, glove[1]);
    elbow[1] = Math.max(0.13, elbow[1]);
    return { knee, ankle, shoulder, elbow, glove };
  });
  return captureDive({ hips, neck, head, limbs }, time, dir, wide);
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
export function matchCamera(match, now, ratio) {
  const shot = match.shot;
  const elapsed = shot ? (now - shot.start) / 1000 : 0;
  const time = elapsed - 0.82;
  const start = clamp(ratio * 0.89, 0.41, 0.78);
  const actor = { ...place(4), start, kick: shot ? time : -1 };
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
    ...(match.closeup
      ? {
          x: 4.6 - start,
          z: 0.245,
          yaw: Math.PI,
          eye: 1.62,
          pitch: -0.065,
          zoom: clamp(ratio * 3, 1, 1.54),
        }
      : {}),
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
