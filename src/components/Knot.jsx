import { useEffect, useRef } from "react";

// A trefoil made of circular fins. Project each fin as an ellipse normal to
// the curve tangent, drawing back to front in camera space.
const TAU = 2 * Math.PI;
const points = Array.from({ length: 198 }, (_, i) => {
  const t = (i * TAU) / 198;
  return [
    Math.sin(t) + 2 * Math.sin(2 * t),
    Math.cos(t) - 2 * Math.cos(2 * t),
    -Math.sin(3 * t),
  ];
});

function draw(ctx, pitch, yaw) {
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  const scale = Math.min(width / 7.6, height / 7.85);
  ctx.setTransform(scale, 0, 0, scale, width / 2, height / 2 + scale * 0.26);
  const rx = Math.cos(pitch),
    sx = Math.sin(pitch);
  const ry = Math.cos(yaw),
    sy = Math.sin(yaw);
  const camera = points.map(([x, y, z]) => {
    const front = z * ry - x * sy;
    return {
      x: x * ry + z * sy,
      y: y * rx - front * sx,
      z: y * sx + front * rx,
    };
  });
  const slices = camera.map((p, i) => {
    const next = camera[(i + 1) % camera.length];
    const prev = camera[(i + camera.length - 1) % camera.length];
    const dx = next.x - prev.x,
      dy = next.y - prev.y,
      dz = next.z - prev.z;
    return {
      ...p,
      angle: Math.atan2(dy, dx),
      facing: Math.abs(dz) / Math.hypot(dx, dy, dz),
    };
  });
  const glaze = ctx.createLinearGradient(-0.38, -0.72, 0.38, 0.72);
  for (const [at, color] of [
    [0, "#d7f3ff"],
    [0.12, "#75aaff"],
    [0.32, "#3066ff"],
    [0.57, "#163ad4"],
    [0.85, "#041366"],
    [1, "#253fe6"],
  ]) {
    glaze.addColorStop(at, color);
  }
  ctx.lineWidth = 0.034;
  for (const { x, y, z, angle, facing } of slices.sort((a, b) => a.z - b.z)) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.ellipse(0, 0, 0.78 * facing + 0.045, 0.8, angle, 0, TAU);
    ctx.fillStyle = "#0c218f";
    ctx.fill();
    ctx.strokeStyle = glaze;
    ctx.stroke();
    ctx.globalAlpha = Math.min(0.68, Math.max(0, 0.18 - z * 0.32));
    ctx.fillStyle = ctx.strokeStyle = "#020b40";
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.resetTransform();
}

export default function Knot() {
  const canvas = useRef(null);
  useEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let frame,
      previous,
      pitch = -0.42,
      yaw = 0.65,
      targetX = 0,
      targetY = 0;
    const render = (now) => {
      frame = 0;
      const ease = reduced.matches
        ? 1
        : 1 - Math.exp(-Math.min(50, now - previous) / 115);
      previous = now;
      pitch += (targetX - pitch) * ease;
      yaw += (targetY - yaw) * ease;
      draw(ctx, pitch, yaw);
      if (Math.abs(targetX - pitch) + Math.abs(targetY - yaw) > 0.001) {
        frame = requestAnimationFrame(render);
      }
    };
    function aim(x = 0, y = 0) {
      targetX = -0.16 + y * 0.64;
      targetY = 0.25 + x * 0.85;
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(render);
      }
    }
    function move(e) {
      if (!fine.matches || reduced.matches) return;
      const box = node.getBoundingClientRect();
      aim(
        (e.clientX - box.left) / box.width - 0.5,
        (e.clientY - box.top) / box.height - 0.5,
      );
    }
    function reset() {
      aim();
    }
    const observer = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      node.width = Math.round(node.clientWidth * ratio);
      node.height = Math.round(node.clientHeight * ratio);
      reset();
    });
    observer.observe(node);
    reduced.addEventListener("change", reset);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", reset);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
    };
  }, []);
  return (
    <div className="sculpture" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
