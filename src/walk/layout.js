// All distances are metres. The stairs share a shaft, with a return gallery to the east.
export const rise = 4.2;
export const stairs = { west: -3.42, east: -0.56, bottom: -1.15, top: -6.15, steps: 22 };
export const rooms = [
  { name: "Code desk", level: 1, x: -5.3, z: 0.65, yaw: -Math.PI / 2 },
  { name: "AI lab", level: 1, x: 5.3, z: 0.65, yaw: Math.PI / 2 },
  { name: "Studio", level: 0, x: -5.3, z: 0.65, yaw: -Math.PI / 2 },
  { name: "Shop", level: 0, x: 5.3, z: 0.65, yaw: Math.PI / 2 },
  { name: "Rooftop pitch", level: 2, x: 4.6, z: 3.05, yaw: 0 },
  { name: "Entrance", level: 0, x: 0, z: 4.32, yaw: 0 },
  { name: "Upper gallery", level: 1, x: 0, z: 4.32, yaw: 0 },
  { name: "Library", level: 1, x: 1.24, z: -4.42, yaw: Math.PI / 2 },
  { name: "Meeting room", level: 0, x: 1.24, z: -4.42, yaw: Math.PI / 2 },
];
export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export function place(index = 5) {
  const { x, z, yaw, level } = rooms[index];
  return { x, z, yaw, level, pitch: index >= 5 ? 0.055 : -0.06, flight: null };
}
export function height(p) {
  if (p.flight === null) return p.level * rise;
  return (p.flight + (stairs.bottom - p.z) / (stairs.bottom - stairs.top)) * rise;
}
export function roomAt(p) {
  if (p.flight !== null) return -1;
  if (p.level === 2) return 4;
  if (p.x > 0.54 && p.x < 3.5 && p.z < -3.14 && p.z > -5.85) return p.level === 1 ? 7 : 8;
  if (Math.abs(p.x) < 3.8) return 5 + p.level;
  return (p.level === 0 ? 2 : 0) + (p.x > 0 ? 1 : 0);
}
const near = (x, z, cx, cz, r) => (x - cx) ** 2 + (z - cz) ** 2 < r * r;
function canStand(x, z, level) {
  const ax = Math.abs(x);
  if (ax > 9.02 || z > 4.6 || z < -7.66) return false;
  if (level === 2) {
    if (x > stairs.west - 0.25 && x < stairs.east + 0.25 && z > stairs.bottom && z < -0.74) return false;
    if (x < -4.25 && z > 1.45) return false;
    if (near(x, z, 2.29, -6.38, 0.32) || near(x, z, 6.91, -6.38, 0.32)) return false;
    return true;
  }
  if (level === 0 && near(x, z, 1.47, -1.84, 1.06)) return false;
  if (ax > 3.14 && (z < -0.68 || z > 2.18) && ax < 4.06) return false;
  if (ax >= 4.06) {
    if (ax > 7.48) return false;
    if (z > 3.44 || z < -3.24) return false;
    if (level === 0 && x < 0 && (near(x, z, -6.95, 0.75, 0.84) || near(x, z, -6.9, 2.87, 0.75)))
      return false;
    if (level === 1 && x < 0 && near(x, z, -7.03, 0.74, 0.79)) return false;
    if (level === 1 && x > 0 && near(x, z, 7.26, 0.74, 0.93)) return false;
  }
  if (x > 2.46 && (z > 3.48 || (z < -2.16 && z > -5.4))) return false;
  if (x < -2.5 && z > 3.55) return false;
  return true;
}
function slide(p, x, z) {
  const { west, east, bottom, top } = stairs;
  if (p.flight !== null) {
    if (x < west + 0.23 || x > east - 0.23) return;
    if (z >= bottom || z <= top) {
      p.level = p.flight + (z <= top ? 1 : 0);
      p.flight = null;
    }
  } else {
    if (!canStand(x, z, p.level)) return;
    if (z < bottom && z > top && x < east + 0.23 && x > west - 0.26) {
      if (x < west + 0.23 || x > east - 0.23) return;
      if (p.z >= bottom && p.level < 2) p.flight = p.level;
      else if (p.z <= top && p.level > 0) p.flight = p.level - 1;
      else return;
    }
  }
  p.x = x;
  p.z = z;
}
export function move(p, dx, dz) {
  // Small, axis-separated steps make the player slide along walls and prevent tunneling.
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.075));
  for (let i = 0; i < n; i++) {
    slide(p, p.x + dx / n, p.z);
    slide(p, p.x, p.z + dz / n);
  }
}
