import { mesh } from "./mesh";
import { M } from "./materials";
import { stairs, rise } from "./layout";
const cream = 0xffdeb5,
  white = 0xffffff,
  shell = 0xffc496,
  oak = 0xc88b60,
  dark = 0x422526,
  brass = 0xe3a652,
  teal = 0x195960,
  black = 0x192331,
  blue = 0x245493;
const pi = Math.PI;
export function buildRiad() {
  const m = mesh();
  const { group, quad, box, front, floor, rod, cylinder, ball, ring, panel } = m;
  const ranges = [];
  function batch(level, fn) {
    const start = m.count();
    fn();
    ranges.push({ level, start, count: m.count() - start });
  }
  function pot(x, z, size = 1) {
    group(x, 0, z, 0, () => {
      cylinder(0, 0, 0, 0.21 * size, 0.55 * size, blue, 0, 1, 0.34 * size);
      cylinder(0, 0.51 * size, 0, 0.35 * size, 0.08 * size, brass);
      cylinder(0, 0.59 * size, 0, 0.31 * size, 0.015, dark);
      for (let i = 0; i < 12; i++) {
        const a = i * 2.4,
          t = size * (0.82 + (i % 5) * 0.19),
          r = size * (0.32 + (i % 3) * 0.09);
        const end = [r * Math.cos(a), t, r * Math.sin(a)];
        const mid = [end[0] * 0.54, t + 0.05, end[2] * 0.54];
        const s = Math.sin(a) * size * 0.12,
          c = Math.cos(a) * size * 0.12;
        const left = [mid[0] + s, t - 0.1, mid[2] - c],
          right = [mid[0] - s, t - 0.1, mid[2] + c];
        const root = [0, 0.53 * size, 0];
        quad(root, left, end, mid, i % 2 ? 0x358454 : 0x75ae49);
        quad(root, mid, end, right, i % 2 ? 0x245a39 : 0x538038);
      }
    });
  }
  function lamp(x, y, z, s = 1) {
    const r = 0.2 * s;
    for (const band of [0.06, 0.44]) cylinder(x, y + band * s, z, r * 1.05, 0.025 * s, 0x844a23);
    cylinder(x, y - 0.14 * s, z, 0.038 * s, 0.084 * s, brass, 0, 1, 0.06 * s);

    cylinder(x, y, z, r, 0.035 * s, brass);
    cylinder(x, y + 0.035 * s, z, r, 0.46 * s, 0xffc16b, M.lantern, 2.35, r, 8);
    cylinder(x, y + 0.49 * s, z, r * 1.14, 0.2 * s, brass, 0, 1, 0.04 * s, 8);
    cylinder(x, y - 0.14 * s, z, 0.02 * s, 0.14 * s, brass, 0, 1, r, 8);
    for (let i = 0; i < 6; i++)
      cylinder(
        x + r * Math.cos((i * pi) / 3),
        y,
        z + r * Math.sin((i * pi) / 3),
        0.014 * s,
        0.5 * s,
        dark,
        0,
        1,
        0.014 * s,
        5,
      );
  }
  function wall(x, z, w, angle = 0, paint = shell) {
    group(x, 0, z, angle, () => {
      front(0, 2.05, 0, w, 4.1, paint, M.plaster, w / 3, 1.2);
      front(0, 0.49, 0.011, w, 0.98, white, M.tile, w / 0.87, 1);
      box(0, 1, 0.025, w, 0.07, 0.06, teal);
      box(0, 0.085, 0.03, w, 0.17, 0.07, dark, M.wood, 1);
      box(0, 3.87, 0.055, w, 0.21, 0.15, oak, M.wood, 2);
      box(0, 3.72, 0.05, w, 0.05, 0.12, brass);
    });
  }
  // Arched portals have a solid soffit, contrasting trim and tiled piers.
  function arch(r, h, depth) {
    const outline = (i, extra, z) => {
      const a = (i * pi) / 24;
      return [(r + extra) * Math.cos(a), h + (r * 0.84 + extra) * Math.sin(a), z];
    };
    for (let i = 0; i < 24; i++) {
      const a = outline(i, 0, depth),
        b = outline(i + 1, 0, depth);
      quad(a, b, outline(i + 1, 0, -depth), outline(i, 0, -depth), cream);
      for (const s of [-1, 1]) {
        const z = depth * s,
          l = outline(i, 0, z),
          q = outline(i + 1, 0, z);
        quad(l, q, [q[0], 4.01, z], [l[0], 4.01, z], shell, M.plaster);
        quad(
          outline(i, 0, z * 1.02),
          outline(i + 1, 0, z * 1.02),
          outline(i + 1, 0.18, z * 1.02),
          outline(i, 0.18, z * 1.02),
          i % 2 ? cream : 0xf0ba87,
        );
        quad(
          outline(i, 0.18, z * 1.05),
          outline(i + 1, 0.18, z * 1.05),
          outline(i + 1, 0.225, z * 1.05),
          outline(i, 0.225, z * 1.05),
          teal,
        );
      }
    }
    for (const s of [-1, 1]) {
      box(s * (r + 0.09), h / 2, 0, 0.18, h, depth * 2 + 0.02, cream);
      for (const y of [0.15, h - 0.12]) box(s * (r + 0.1), y, 0, 0.37, 0.23, depth * 2 + 0.22, teal);
      box(s * (r + 0.1), h - 0.26, 0, 0.29, 0.055, depth * 2 + 0.16, brass);
    }
  }
  function windowPanel(x, z, angle, w = 2.25) {
    group(x, 0, z, angle, () => {
      box(0, 2.31, 0, w + 0.26, 2.46, 0.09, dark);
      front(0, 2.31, 0.055, w, 2.25, white, M.sky);
      for (let i = -2; i <= 2; i++) box((w * i) / 4, 2.31, 0.085, 0.052, 2.3, 0.07, oak);
      box(0, 2.89, 0.09, w, 0.065, 0.08, oak);
      box(0, 1.14, 0.08, w + 0.35, 0.12, 0.28, cream);
      for (let i = 0; i < 12; i++) box(((i - 5.5) * w) / 12, 3.28, 0.11, w / 13, 0.3, 0.07, teal);
    });
  }
  function painting(x, y, z, w, h) {
    box(x, y, z, w + 0.12, h + 0.12, 0.06, dark);
    front(x, y, z + 0.033, w + 0.05, h + 0.05, brass);
    front(x, y, z + 0.036, w, h, white, M.poster);
  }
  function stairway() {
    const { top, bottom, steps, west, east } = stairs;
    const d = (bottom - top) / steps,
      h = rise / steps,
      x = (west + east) / 2;
    for (let i = 0; i < steps; i++) {
      const z = bottom - d * (i + 0.5),
        y = h * (i + 1);
      box(x, y - h / 2, z, east - west, h, d, cream, M.stone);
      front(x, y - h / 2, z + d / 2 + 0.002, east - west, h, white, M.tile, 5, 0.34);
      box(x, y - 0.012, z + d / 2, 0.01 + east - west, 0.025, 0.06, oak);
      if (i % 2 === 0) box(east, y + 0.45, z, 0.075, 0.94, 0.075, teal);
    }
    rod([east, 0.95, bottom], [east, rise + 0.95, top], 0.069, brass, 8);
  }
  function interior(level) {
    const up = level === 1;
    // The floor at the bottom closes the unused underside of the staircase.
    if (!up) floor(0, 0, -1.5, 18.8, 13, white, M.floor, 7, 5);
    else slab();
    wall(0, -8, 18.8);
    wall(0, 5, 18.8, pi);
    windowPanel(1.5, -7.96, 0, 2.85);
    windowPanel(0, 4.95, pi, 2.4);
    for (const sign of [-1, 1]) {
      const angle = (-sign * pi) / 2;
      wall(sign * 9.4, -1.5, 13, angle, up && sign > 0 ? 0x6696aa : cream);
      // Paired wall faces leave the room opening between z=-1 and z=2.5.
      for (const [z, w] of [
        [-4.5, 7],
        [3.75, 2.5],
      ]) {
        for (const dir of [-1, 1]) wall(sign * 3.6 + dir * 0.14, z, w, (dir * pi) / 2);
      }
      group(sign * 3.6, 0, 0.75, angle, () => {
        arch(1.75, 2.14, 0.14);
        panel(0, 3.78, 0.23, 1.85, 0.3, up ? (sign === -1 ? 2 : 3) : sign === -1 ? 0 : 1);
        for (const k of [-1, 1]) lamp(2.14 * k, 2, 0.44, 0.85);
      });
      pot(sign * 3, 4.32, 1.35);
      group(sign * 6.57, 0, -4.58, 0, () => {
        wall(0, 0, 5.68, 0, cream);
        windowPanel(0, 0.05, 0, 3.25);
      });
      group(sign * 6.57, 0, 4.93, pi, () => {
        painting(0, 2.25, 0, 1.55, 1.94);
        box(0, 0.29, 0.51, 3.9, 0.52, 1.04, teal);
        box(0, 0.81, 0.21, 3.9, 0.62, 0.36, teal);
        for (let i = -1; i <= 1; i++) box(i * 1.23, 0.61, 0.62, 1.19, 0.17, 0.79, 0xfbb359);
        pot(-2.32, 0.71, 1.2);
        pot(2.32, 0.71, 0.9);
      });
      floor(sign * 6.25, 0.012, 0.65, 4.24, 5.35, white, M.rug);
      group(sign * 9.37, 0, 0.75, angle, () => {
        const id = (up ? 0 : 2) + (sign > 0 ? 1 : 0);
        furnish(id);
        for (const s of [-1, 1]) {
          lamp(s * 2.25, 2.38, 0.42, 0.98);
          pot(s * 3.33, 0.75, 1.28);
        }
      });
      cylinder(sign * 6.1, 3.42, 0.75, 0.02, 0.6, brass);
      lamp(sign * 6.1, 2.85, 0.75, 0.95);
    }
    if (!up) {
      group(1.47, 0, -1.84, 0, () => {
        cylinder(0, 0, 0, 0.89, 0.11, teal, M.tile, 1, 0.89, 12);
        cylinder(0, 0.11, 0, 0.81, 0.21, cream, M.tile, 1, 0.81, 12);
        cylinder(0, 0.32, 0, 0.83, 0.022, brass, 0, 1, 0.83, 12);
        cylinder(0, 0.342, 0, 0.72, 0.012, 0x22979d, 0, 1, 0.72, 24);
        cylinder(0, 0.35, 0, 0.19, 0.46, teal, M.tile, 1, 0.08);
        cylinder(0, 0.81, 0, 0.08, 0.19, cream, 0, 1, 0.36, 12);
        cylinder(0, 1, 0, 0.36, 0.045, brass);
        cylinder(0, 1.045, 0, 0.32, 0.012, 0x60d8d2);
      });
    }
    // Brass filigree, bougainvillea and carved corbels in the two galleries.
    for (const s of [-1, 1]) {
      for (let j = 0; j < 10; j++) {
        const z = -0.72 + j * 0.325,
          h = 3.78 - 0.27 * Math.sin(j * 0.34);
        box(3.33 * s, h, z, 0.115, 0.13, 0.32, 0x295337);
        for (let k = 0; k < 3; k++)
          ball(
            3.25 * s,
            h - 0.1 - 0.08 * Math.cos(k * j),
            z + 0.085 * k,
            0.096,
            k % 2 ? 0xcf2169 : 0xf04b72,
            4,
          );
      }
      for (let i = 0; i < 6; i++) {
        const z = 4.72 - i * 1.98;
        box(3.28 * s, 3.73, z, 0.39, 0.32, 0.21, oak, M.wood);
        box(3.28 * s, 3.55, z, 0.41, 0.04, 0.24, brass);
      }
      for (let j = 0; j < 4; j++) {
        const a = [s * 3.22, 3.48, 2.62],
          b = [s * 3.22, 3.09, 2.62 + j * 0.5];
        const x = s * (3.22 - j * 0.51);
        a[0] = x;
        b[0] = x;
        b[2] = 2.62;
        b[1] += 0.17 * Math.cos(j * 1.34);
        rod(a, b, 0.011, brass, 4);
        lamp(...b, 0.39);
      }
    }
    stairway();
    for (let z = -7; z < 5; z += 2) {
      const start = z >= -5 && z <= -1 ? -0.55 : -3.5;
      box((start + 3.5) / 2, 3.94, z, 3.5 - start, 0.13, 0.18, dark, M.wood, 1);
      for (const sign of [-1, 1]) box(sign * 6.55, 3.94, z, 5.68, 0.13, 0.19, dark, M.wood, 1);
    }
    floor(0, 0.014, 1.35, 4.89, 4.67, white, M.rug);
    for (const side of [-1, 1]) {
      // The tiled portal and carved soffit frame the view into each room.
      group(side * 3.6, 0, 0.75, (-side * pi) / 2, () => {
        for (const k of [-1, 1]) {
          front(k * 1.91, 1.4, 0.18, 0.28, 2.77, white, M.tile, 0.5, 4);
          box(k * 1.76, 1.17, 0.19, 0.075, 2.34, 0.11, brass);
          for (let j = 0; j < 6; j++) box(k * 1.77, 0.2 + j * 0.36, 0.21, 0.118, 0.036, 0.14, cream);
        }
        for (let i = 0; i < 19; i++) {
          const a = ((i + 0.5) * pi) / 19;
          ball(1.89 * Math.cos(a), 2.1 + 1.63 * Math.sin(a), 0.18, 0.067, brass, 4, 1.28);
        }
      });
      group(side * 6.57, 0, 4.93, pi, () => {
        for (let j = -1; j <= 1; j++) {
          box(j * 1.2, 0.98, 0.5, 0.73, 0.62, 0.27, cream, M.rug);
          box(j * 1.2, 1.29, 0.5, 0.75, 0.025, 0.276, brass);
        }
        cylinder(0, 0, 1.04, 0.22, 0.39, oak, M.wood, 1, 0.13);
        cylinder(0, 0.39, 1.04, 0.54, 0.064, brass, 0, 1, 0.54, 12);
        cylinder(0, 0.46, 1.04, 0.163, 0.205, brass, 0, 1, 0.068);
        for (const k of [-1, 1]) cylinder(0.294 * k, 0.46, 1.04, 0.066, 0.121, teal);
      });
    }
    if (!up) {
      floor(1.47, 0.013, -1.84, 2.13, 2.13, white, M.tile, 3, 3);
      for (const k of [-1, 1]) {
        const x = 1.47 + k * 0.91;
        lamp(x, 0.22, -2.52, 0.88);
        cylinder(x, 0.02, -2.52, 0.195, 0.18, brass);
      }
    }
    cylinder(0, 3.48, 1.23, 0.025, 0.64, brass);
    lamp(0, 2.6, 1.23, 1.32);
    group(3.4, 0, -3.81, -pi / 2, () => {
      if (up) {
        for (let row = 0; row < 4; row++) {
          box(0, 1.14 + row * 0.55, 0.13, 2.32, 0.08, 0.34, oak, M.wood);
          for (let j = 0; j < 13; j++) {
            const h = 0.3 + ((j * 7) % 5) * 0.04;
            box(
              -1 + j * 0.165,
              1.18 + row * 0.55 + h / 2,
              0.19,
              0.15,
              h,
              0.23,
              [teal, dark, brass, blue, oak][(j + row) % 5],
            );
            box(-1 + j * 0.165, 1.25 + row * 0.55, 0.31, 0.15, 0.019, 0.012, cream);
          }
        }
      } else {
        painting(0, 2.45, 0, 1.63, 1.95);
        cylinder(0.36, 0.96, 0.26, 0.17, 0.19, brass);
        cylinder(0.36, 1.15, 0.26, 0.18, 0.12, brass, 0, 1, 0.045);
        for (const x of [0.02, 0.74]) cylinder(x, 0.96, 0.28, 0.085, 0.15, 0x8ed6ce);
      }
      box(0, 0.47, 0.22, 2.24, 0.94, 0.48, oak, M.panels);
      pot(1.55, 0.44, 1.25);
      lamp(-0.53, 0.96, 0.31, 0.7);
    });
    group(-3.41, 0, -2, pi / 2, () => panel(0, 2.12, 0.1, 1.65, 0.43, up ? 5 : 4));
    for (let i = 0; i < 3; i++) lamp(-3.2, 2.05 + i * 1.18, -1.57 - i * 1.55, 0.62);
    group(1.5, 0, -6.6, 0, () => panel(0, 3.12, 0, 2.4, 0.45, 6));
  }
  function slab() {
    for (const [x1, x2, z1, z2] of [
      [-9.4, 9.4, -8, -6.15],
      [-9.4, 9.4, -1.15, 5],
      [-9.4, -3.42, -6.15, -1.15],
      [-0.56, 9.4, -6.15, -1.15],
    ]) {
      const w = x2 - x1,
        d = z2 - z1,
        x = (x2 + x1) / 2,
        z = (z2 + z1) / 2;
      box(x, -0.09, z, w, 0.18, d, cream, M.plaster, 3);
      floor(x, 0.004, z, w, d, white, M.floor, w / 2.6, d / 2.6);
    }
  }
  function furnish(id) {
    const code = id === 0,
      lab = id === 1,
      studio = id === 2,
      shop = id === 3;
    const tone = lab ? black : oak;
    box(0, 0.89, 0.86, 4.4, 0.14, 1.49, tone, M.wood, 1.5);
    for (const side of [-1, 1]) {
      box(side * 1.7, 0.4, 0.82, 0.65, 0.84, 1.2, tone, M.panels);
      for (let j = 0; j < 3; j++) box(side * 1.7, 0.17 + j * 0.25, 1.44, 0.19, 0.032, 0.05, brass);
    }
    if (!lab) {
      for (const y of shop ? [1.84, 2.62, 3.37] : [2.78]) {
        box(0, y, 0.36, 3.84, 0.1, 0.71, oak, M.wood, 1.4);
        for (let i = 0; i < 13; i++) {
          const h = 0.24 + 0.19 * (0.5 + 0.5 * Math.sin(82 * i + y));
          if (shop) {
            if (i % 3 !== 0) continue;
            cylinder(
              (i - 6) * 0.258,
              y + 0.05,
              0.36,
              0.14,
              h,
              [blue, teal, cream][(i % 5) % 3],
              0,
              1,
              0.09,
            );
            cylinder((i - 6) * 0.258, y + h + 0.05, 0.36, 0.08, 0.045, brass);
          } else if (i !== 6) {
            box(
              (i - 6) * 0.26,
              y + 0.055 + h / 2,
              0.33,
              0.212,
              h,
              0.37,
              [teal, 0xe87744, cream, blue][i % 4],
            );
            box((i - 6) * 0.26, y + 0.125, 0.522, 0.203, 0.018, 0.012, brass);
          }
        }
      }
    }
    if (shop) {
      for (const k of [-1, 1]) {
        box(k * 1.27, 1.18, 1.06, 0.61, 0.44, 0.58, 0xd49c61);
        box(k * 1.27, 1.18, 1.06, 0.082, 0.45, 0.59, cream);
        front(k * 1.27, 1.19, 1.362, 0.26, 0.148, cream);
        for (let j = 0; j < 4; j++)
          box(k * 1.27 + 0.035 * j - 0.065, 1.2, 1.366, 0.016, 0.084, 0.01, dark);
      }
    }
    if (code) {
      box(0, 1.062, 0.75, 1.58, 0.2, 1.13, cream);
      box(0, 1.78, 0.74, 1.74, 1.26, 1.18, 0xf7d6a0);
      box(0, 1.78, 1.35, 1.46, 0.998, 0.07, black);
      front(0, 1.8, 1.39, 1.36, 0.89, white, M.screen, 1, 1, 1.6);
      for (let i = 0; i < 5; i++) box(0.52 + 0.051 * i, 1.23, 1.341, 0.023, 0.081, 0.018, dark);
      box(0, 0.99, 1.44, 1.24, 0.055, 0.3, cream);
      for (let i = 0; i < 13; i++)
        for (let j = 0; j < 3; j++)
          box((i - 6) * 0.09, 1.033, 1.34 + j * 0.084, 0.076, 0.025, 0.065, i === 12 ? 0xf26836 : white);
      lamp(-1.54, 0.98, 1, 0.82);
      for (let j = 0; j < 3; j++) {
        box(1.38, 1.009 + j * 0.085, 0.58, 0.66, 0.078, 0.44, [dark, teal, cream][j]);
        box(1.38, 1.009 + j * 0.085, 0.8, 0.61, 0.047, 0.018, cream);
      }
      for (const k of [-1, 1]) {
        box(k * 0.411, 0.68, 2.36, 0.066, 0.39, 0.51, oak, M.wood);
        box(k * 0.411, 0.881, 2.36, 0.083, 0.066, 0.6, brass);
      }
      cylinder(1.44, 0.96, 1.1, 0.125, 0.25, teal);
      cylinder(0, 0, 2.37, 0.31, 0.09, black);
      cylinder(0, 0.08, 2.37, 0.062, 0.42, black);
      box(0, 0.53, 2.37, 0.79, 0.16, 0.72, 0x9f4429);
      box(0, 0.91, 2.69, 0.79, 0.68, 0.16, 0xb64d2d);
    }
    if (lab) {
      for (const s of [-1, 1]) {
        box(s * 1.31, 1.34, 0.5, 0.1, 0.8, 0.14, black);
        box(s * 1.31, 1.93, 0.56, 1.57, 1.11, 0.14, black);
        front(s * 1.31, 1.93, 0.64, 1.48, 1, white, s === 1 ? M.screen : M.glass, 1, 1, 1.7);
        box(s * 2.95, 1.43, 0.5, 0.88, 2.86, 0.97, black);
        for (let j = 0; j < 12; j++) {
          box(s * 2.95, 0.25 + 0.209 * j, 1, 0.77, 0.178, 0.06, 0x0a1223);
          front(s * 2.95, 0.25 + 0.209 * j, 1.038, 0.47, 0.025, 0x24cbea, 0, 1, 1, 2);
        }
      }
      cylinder(0, 0, 2.11, 0.565, 0.93, black);
      cylinder(0, 0.93, 2.11, 0.59, 0.074, 0x27f3ff, 0, 2.1);
      cylinder(0, 1.004, 2.11, 0.48, 0.06, teal);
      for (let j = 0; j < 8; j++) {
        group(0, 1.98, 2.11, (j * pi) / 8, () => {
          const pt = (a) => [0.729 * Math.cos(a), 0.729 * Math.sin(a), 0];
          for (let i = 0; i < 20; i++)
            rod(pt((i * pi) / 10), pt(((i + 1) * pi) / 10), 0.012, 0x43d9ff, 4, 0, 2.8);
        });
      }
      for (let j = -2; j <= 2; j++)
        ring(0, 1.98 + j * 0.27, 2.11, Math.sqrt(0.53 - (j * 0.27) ** 2), 0.02, 0x51ffff);
    }
    if (studio) {
      box(0, 1.76, 0.6, 2.17, 1.38, 0.14, black);
      front(0, 1.76, 0.68, 2.04, 1.25, white, M.poster, 1, 1, 1.57);
      box(0, 1.05, 0.5, 0.22, 0.24, 0.21, black);
      for (let i = 0; i < 3; i++) {
        const a = (i * 2 * pi) / 3;
        rod([0.69 * Math.cos(a), 0.02, 2.42 + 0.69 * Math.sin(a)], [0, 1.39, 2.42], 0.04, black);
      }
      cylinder(0, 1.34, 2.42, 0.15, 0.17, black);
      box(0, 1.7, 2.42, 0.68, 0.46, 0.38, 0x292933);
      box(0.05, 1.965, 2.42, 0.34, 0.128, 0.26, black);
      rod([0, 1.71, 2.58], [0, 1.71, 2.88], 0.19, black, 16);
      rod([0, 1.71, 2.88], [0, 1.71, 2.91], 0.164, 0x586d81, 16);
      rod([0, 1.71, 2.91], [0, 1.71, 2.92], 0.12, 0x15203a, 16);
      ball(0.05, 1.76, 2.933, 0.025, 0x96d8fe, 6, 2);
      cylinder(-2.14, 0, 2.43, 0.034, 2.12, black);
      rod([-2.14, 2.1, 2.23], [-2.14, 2.1, 2.56], 0.23, black, 8, 0, 1, 0.7);
      rod([-2.14, 2.1, 2.56], [-2.14, 2.1, 2.58], 0.66, 0xffedcc, 8, 0, 3);
      lamp(1.54, 0.96, 0.98, 0.74);
    }
    if (shop) {
      for (const [x, y, z, w, h] of [
        [-1.55, 0.96, 1, 0.83, 0.52],
        [-1.51, 1.48, 0.97, 0.63, 0.32],
        [0.7, 0.96, 1.24, 0.89, 0.37],
        [1.68, 0.96, 0.95, 0.85, 0.65],
        [-0.43, 0.96, 1.08, 0.81, 0.49],
      ]) {
        box(x, y + h / 2, z, w, h, 0.64, 0xca8949);
        box(x, y + h / 2, z, w * 0.19, h + 0.01, 0.65, 0xf7cc84);
        front(x - 0.19, y + h * 0.45, z + 0.331, 0.19, 0.12, white);
        for (let i = 0; i < 6; i++)
          front(x - 0.249 + 0.023 * i, y + h * 0.45, z + 0.333, 0.01, 0.071, black);
      }
    }
  }
  function roof() {
    slab();
    for (const side of [-1, 1]) {
      box(9.28 * side, 0.48, -1.5, 0.23, 0.96, 13, shell, M.plaster, 2);
      box(9.28 * side, 0.96, -1.5, 0.32, 0.085, 13, teal);
      box(0, 0.48, side * 6.4 - 1.5, 18.8, 0.96, 0.22, shell, M.plaster, 2);
      box(0, 0.96, side * 6.4 - 1.5, 18.8, 0.085, 0.34, teal);
      for (let i = 0; i < 4; i++) {
        const x = -8.58 + i * 5.7,
          z = side * 6.05 - 1.5;
        cylinder(x, 0.01, z, 0.045, 3.09, oak);
        for (let j = 0; j < 8 && i < 3; j++) {
          const wave = (k) => [x + (5.7 * k) / 8, 3.08 - 0.44 * Math.sin((pi * k) / 8), z];
          rod(wave(j), wave(j + 1), 0.014, black, 4);
          ball(...wave(j), 0.058, 0xffad50, 6, 2);
        }
      }
    }
    for (const x of [stairs.west, stairs.east]) {
      box(x, 0.51, -3.65, 0.14, 1.02, 5, shell);
      box(x, 1.03, -3.65, 0.2, 0.065, 5, teal);
    }
    box(-2, 0.5, -1.1, 2.95, 1, 0.15, shell);
    box(-2, 1.02, -1.1, 3.1, 0.07, 0.25, teal);
    group(4.6, 0, -1.5, 0, () => {
      floor(0, 0.016, 0, 8.45, 11.96, white, M.grass, 1, 1);
      for (const s of [-1, 1]) {
        floor(s * 3.94, 0.025, 0, 0.062, 10.8, white);
        floor(0, 0.025, s * 5.4, 7.95, 0.07, white);
        floor(0, 0.025, s * 3.45, 5.34, 0.07, white);
        for (const t of [-1, 1]) floor(t * 2.64, 0.025, s * 4.42, 0.07, 2, white);
      }
      floor(0, 0.025, 0, 7.94, 0.06, white);
      ring(0, 0.03, 0, 1.4, 0.061, white);
      for (const s of [-1, 1]) cylinder(s * 2.31, 0, -4.88, 0.056, 2.35, white);
      box(0, 2.34, -4.88, 4.7, 0.11, 0.11, white);
      // Opaque strips keep early depth testing available throughout the scene.
      for (let i = -15; i <= 15; i++) front(i * 0.15, 1.14, -5.33, 0.016, 2.28, cream);
      for (let i = 1; i <= 15; i++) front(0, i * 0.15, -5.33, 4.62, 0.016, cream);
      ball(0.22, 0.229, 0.4, 0.216, white, 12);
      for (let i = 0; i < 6; i++)
        ball(
          0.22 + 0.19 * Math.cos((i * pi) / 3),
          0.23 + 0.05 * (i % 2),
          0.4 + 0.19 * Math.sin((i * pi) / 3),
          0.053,
          black,
          6,
        );
      ball(0.22, 0.417, 0.4, 0.057, black, 6);
    });
    group(-6.76, 0, 3.25, pi, () => {
      floor(0, 0.02, 0, 4.1, 2.8, white, M.rug);
      for (const s of [-1, 1]) {
        box(s * 2, 1.6, 0, 0.15, 3.2, 0.16, oak);
        pot(s * 1.68, 1.21);
      }
      for (let j = 0; j < 9; j++) box(0, 3.15, j * 0.36 - 1.46, 4.5, 0.16, 0.13, oak);
      box(0, 0.45, -0.42, 3.54, 0.82, 0.91, 0xac4b33);
      box(0, 0.77, -0.8, 3.6, 0.63, 0.19, teal);
      cylinder(0, 0.01, 0.71, 0.61, 0.46, brass);
      lamp(0, 0.47, 0.71, 0.64);
    });
    for (let i = 0; i < 4; i++)
      group(0, 0, 0, (i * pi) / 2, () => {
        front(0, 4, -34, 69, 39, white, M.sky, 2, 1);
        for (let j = 0; j < 23; j++) {
          const x = (j - 11) * 2.24,
            z = -19 - (j % 5) * 1.6;
          const h = 2.6 + Math.cos(j * 7 + i) * 1.58;
          box(x, h / 2 - 3, z, 2.15, h + 6, 3, 0x754950);
          for (let k = 0; k < 3; k++)
            front(x - 0.65 + k * 0.64, h - 0.66, z + 1.51, 0.216, 0.39, 0xffb261, 0, 1, 1, 1.65);
        }
      });
    ball(-7, 11, -23, 1.35, 0xffedb7, 16, 1.8);
  }
  for (let i = 0; i < 2; i++) batch(i, () => group(0, rise * i, 0, 0, () => interior(i)));
  batch(2, () => group(0, rise * 2, 0, 0, roof));
  return { ranges, vertices: m.build() };
}
