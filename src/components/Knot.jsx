import { useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";

const tau = 2 * Math.PI;
const modes = ["Globe", "Trefoil", "Torus"];
function point(mode, u, v) {
  if (mode === 0) return [Math.sin(u) * Math.cos(v), Math.sin(v), Math.cos(u) * Math.cos(v)];
  if (mode === 2)
    return [
      (0.65 + 0.32 * Math.cos(v)) * Math.cos(u),
      (0.65 + 0.32 * Math.cos(v)) * Math.sin(u),
      0.32 * Math.sin(v),
    ];
  const center = (t) => [
    Math.sin(t) + 2 * Math.sin(2 * t),
    Math.cos(t) - 2 * Math.cos(2 * t),
    -Math.sin(3 * t),
  ];
  const c = center(u),
    [dx, dy, dz] = center(u + 0.001).map((n, i) => n - c[i]);
  const h = Math.atan2(dy, dx),
    a = Math.atan2(dz, Math.hypot(dx, dy));
  const r = 0.76 * Math.cos(v),
    s = 0.76 * Math.sin(v);
  return [
    (c[0] - r * Math.sin(h) - s * Math.cos(h) * Math.sin(a)) / 3.7,
    (c[1] + r * Math.cos(h) - s * Math.sin(h) * Math.sin(a) + 0.25) / 3.7,
    (c[2] + s * Math.cos(a)) / 3.7,
  ];
}

// Sample the two families of mesh lines once when the display changes.
function mesh(mode) {
  const paths = [];
  const count = mode === 1 ? 88 : mode === 2 ? 44 : 14;
  for (let dimension = 0; dimension < 2; dimension++) {
    const lines = dimension ? (mode === 0 ? 13 : 12) : count;
    const samples = dimension && mode === 1 ? 130 : 55;
    for (let i = 0; i < lines; i++) {
      const path = [];
      for (let j = 0; j <= samples; j++) {
        const u = dimension ? j / samples : i / lines;
        const v = dimension ? (mode === 0 ? (i + 1) / (lines + 1) : i / lines) : j / samples;
        path.push(point(mode, u * tau, mode === 0 ? (v - 0.5) * Math.PI : v * tau));
      }
      paths.push(path);
    }
  }
  return paths;
}

function paint(ctx, paths, pitch, yaw, mode) {
  const { width: w, height: h } = ctx.canvas;
  const scale = Math.min(w, h) * 0.453;
  const sin = Math.sin(pitch),
    cos = Math.cos(pitch),
    s = Math.sin(yaw),
    c = Math.cos(yaw);
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(-0.38);
  ctx.scale(scale, scale);
  ctx.lineWidth = ((mode === 0 ? 1.3 : 0.94) * Math.min(devicePixelRatio, 2)) / scale;
  for (const front of [false, true]) {
    ctx.strokeStyle = front ? "#ff6c28" : "#a8340c";
    ctx.globalAlpha = front ? 1 : 0.54;
    ctx.beginPath();
    for (const path of paths) {
      let first = true;
      for (const [x, y, z] of path) {
        const xx = x * c + z * s,
          zz = z * c - x * s;
        const yy = y * cos - zz * sin,
          depth = y * sin + zz * cos;
        if (depth > 0 !== front) {
          first = true;
          continue;
        }
        if (first) ctx.moveTo(xx, yy);
        else ctx.lineTo(xx, yy);
        first = false;
      }
    }
    ctx.stroke();
  }
  if (mode === 0) {
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, tau);
    ctx.stroke();
  }
  ctx.restore();
}

export default function Knot() {
  const [mode, setMode] = useState(0);
  const screen = useRef(null);
  useEffect(() => {
    const node = screen.current,
      button = node.parentElement;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    const paths = mesh(mode);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const base = [0.36, 0.24, 0.92][mode];
    let frame,
      prev,
      pitch = base + 0.46,
      yaw = -1.6,
      gx = base,
      gy = 0.17;
    function render(now) {
      frame = 0;
      const factor = reduced.matches ? 1 : 1 - Math.exp(-Math.min(60, Math.max(1, now - prev)) / 220);
      pitch += (gx - pitch) * factor;
      yaw += (gy - yaw) * factor;
      prev = now;
      paint(ctx, paths, pitch, yaw, mode);
      if (Math.abs(gx - pitch) + Math.abs(gy - yaw) > 0.002) frame = requestAnimationFrame(render);
    }
    function aim(x = 0, y = 0) {
      gx = base - y;
      gy = 0.17 + 2 * x;
      if (!frame) {
        prev = performance.now();
        frame = requestAnimationFrame(render);
      }
    }
    function move(e) {
      if (reduced.matches || e.pointerType === "touch") return;
      const box = button.getBoundingClientRect();
      aim((e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5);
    }
    function reset() {
      aim();
    }
    const observer = new ResizeObserver(() => {
      const density = Math.min(devicePixelRatio || 1, 2);
      node.width = Math.round(node.clientWidth * density);
      node.height = Math.round(node.clientHeight * density);
      reset();
    });
    observer.observe(node);
    reduced.addEventListener("change", reset);
    button.addEventListener("pointermove", move);
    button.addEventListener("pointerleave", reset);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", reset);
      button.removeEventListener("pointermove", move);
      button.removeEventListener("pointerleave", reset);
    };
  }, [mode]);
  return (
    <button
      type="button"
      className="machine"
      onClick={() => setMode((n) => (n + 1) % modes.length)}
      aria-label={"Change display. Showing " + modes[mode]}
    >
      <img src="/work/terminal.webp" width="1254" height="1254" alt="" fetchPriority="high" />
      <canvas ref={screen} aria-hidden="true" />
      <span className="swap">
        <RefreshCw size={13} /> Change display
      </span>
    </button>
  );
}
