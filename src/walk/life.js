import { mesh } from "./mesh";
import { height, move, clamp } from "./layout";

// The chase camera follows the same wall constraints as the player.
export function camera(player, settings, phase, stride, now, opening) {
  const view = { ...player, eye: 1.58, day: settings.day, clock: now, opening };
  if (!settings.third || player.flight !== null) return view;
  const back = { ...player };
  const dx = -Math.sin(player.yaw),
    dz = Math.cos(player.yaw);
  for (let i = 1; i <= 29; i++) {
    move(back, dx * 0.085, dz * 0.085);
    if (
      back.flight !== null ||
      back.level !== player.level ||
      Math.abs(back.x - player.x - dx * i * 0.085) > 0.01 ||
      Math.abs(back.z - player.z - dz * i * 0.085) > 0.01
    )
      break;
    view.x = back.x;
    view.z = back.z;
  }
  if (Math.hypot(view.x - player.x, view.z - player.z) < 0.85) {
    view.x = player.x;
    view.z = player.z;
    return view;
  }
  view.eye = 2.03;
  view.pitch = clamp(player.pitch - 0.33, -0.8, 0.35);
  view.actor = { ...player, phase, stride, seated: settings.seated };
  return view;
}
function avatar(m, p) {
  const { group, box, rod, ball, cylinder } = m;
  const skin = 0xb57250,
    coat = 0x12625c,
    pants = 0x203343;
  const gait = Math.sin(p.phase) * p.stride;
  const hip = p.seated ? 0.51 : 0.88 + 0.038 * Math.abs(gait);
  group(p.x, height(p), p.z, -p.yaw, () => {
    cylinder(0, 0.028, 0, 0.31, 0.005, 0x543d36, 0, 0.7);
    if (p.seated) {
      box(0, 0.21, 0, 0.45, 0.4, 0.45, 0x8f4726);
      box(0, 0.43, 0, 0.48, 0.065, 0.48, 0xe2a056);
    }
    cylinder(0, hip - 0.05, 0, 0.18, 0.57, coat, 0, 1, 0.245, 8);
    cylinder(0, hip + 0.5, 0, 0.096, 0.09, skin);
    ball(0, hip + 0.73, 0, 0.173, skin, 10);
    ball(0, hip + 0.81, 0.023, 0.185, 0x211817, 10);
    box(0, hip + 0.36, 0.23, 0.037, 0.16, 0.015, 0xffdc84);
    for (const s of [-1, 1]) {
      const x = 0.107 * s,
        swing = gait * s,
        lift = Math.max(0, Math.cos(p.phase) * s) * p.stride;
      const foot = [x, 0.085 + lift * 0.15, p.seated ? -0.45 : 0.34 * swing];
      const knee = [
        x,
        p.seated ? 0.5 : 0.48 + lift * 0.09,
        p.seated ? -0.43 : swing * 0.17 - 0.07 - lift * 0.15,
      ];
      rod([x, hip, 0], knee, 0.097, pants, 6);
      rod(knee, foot, 0.078, pants, 6);
      box(x, foot[1] - 0.013, foot[2] - 0.053, 0.15, 0.126, 0.265, 0xffeed3);
      const elbow = [s * 0.297, hip + 0.21, p.seated ? -0.08 : -swing * 0.16];
      const hand = [s * 0.252, hip + (p.seated ? 0.08 : 0.015), p.seated ? -0.32 : -0.12 - swing * 0.29];
      rod([s * 0.19, hip + 0.45, 0], elbow, 0.083, coat, 6);
      rod(elbow, hand, 0.069, coat, 6);
      ball(...hand, 0.075, skin, 6);
      box(s * 0.274, hip + 0.33, elbow[2] * 0.5, 0.075, 0.047, 0.14, 0xffd382);
    }
  });
}
// Only moving objects enter the streaming buffer. Keep the building on the GPU.
export function animate(p) {
  const m = mesh(),
    t = p.clock || 0;
  if (p.level === 0) {
    m.group(1.47, 0, -1.84, 0, () => {
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4,
          x = Math.cos(a),
          z = Math.sin(a);
        for (let j = 0; j < 3; j++) {
          const q = (t * 1.3 + i * 0.17 + j / 3) % 1,
            r = 0.12 + 0.45 * q;
          m.ball(r * x, 1.06 + 0.38 * q - 1.09 * q * q, r * z, 0.032, 0x8bdeec, 4, 1.7);
        }
      }
      for (let i = 0; i < 2; i++)
        m.ring(0, 0.357, 0, 0.35 + 0.31 * ((t * 0.82 + i * 0.5) % 1), 0.012, 0xa0e5dc, 24);
    });
    if (p.opening < 1 && p.z > 3.4)
      for (const s of [-1, 1])
        m.group(s * 1.58, 0, 3.38, -s * p.opening * 1.57, () => {
          m.box(-s * 0.79, 1.97, 0, 1.58, 3.94, 0.07, 0x783722, 14);
          m.box(-s * 1.53, 1.97, 0, 0.066, 3.94, 0.09, 0xe1a756);
          m.ring(-s * 1.28, 1.48, 0.09, 0.092, 0.032, 0xf1b959);
          m.ball(-s * 1.28, 1.46, 0.084, 0.083, 0xffcf73, 8);
        });
  }
  if (p.level < 2) {
    const y = p.level * 4.2;
    for (const s of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const x = 1.5 + s * (1.32 - i * 0.085),
          d = 0.064 * Math.cos(i * 3);
        const b = 0.12 * Math.sin(t * 1.6 + i * 0.17);
        m.quad(
          [x, 3.5 + y, -7.77 + d],
          [x + s * 0.088, 3.5 + y, -7.77 - d],
          [x + s * 0.088 + b, 0.23 + y, -7.61 - d],
          [x + b, 0.23 + y, -7.61 + d],
          i % 2 ? 0x92384a : 0xb64551,
        );
      }
      for (let j = 0; j < 6; j++) {
        const x = 2.98 * s,
          z = 4.3,
          top = x + 0.43 * Math.sin(j * 2.1) + 0.06 * Math.sin(t * 2 + j);
        m.quad(
          [x, y + 0.8, z],
          [top - 0.11, y + 1.65, z + 0.14],
          [top, y + 2.25 - j * 0.09, z + 0.25],
          [top + 0.08, y + 1.56, z + 0.21],
          j % 2 ? 0x386836 : 0x75a746,
        );
      }
    }
    m.ball(0, y + 2.83, 1.23, 0.299, 0xffaa51, 8, 1.75 + 0.17 * Math.sin(t * 3));
  }
  if (p.actor) avatar(m, p.actor);
  return m.build();
}
