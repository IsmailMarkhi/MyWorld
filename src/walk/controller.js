import { place, move, roomAt, clamp } from "./layout";
import { renderer } from "./renderer";

const actions = new Set([
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "KeyE",
]);

export function startWalk({ canvas, stick, arrow, update, open }) {
  const scene = renderer(canvas);
  const abort = new AbortController();
  const listen = (el, event, fn) => el.addEventListener(event, fn, { signal: abort.signal });
  const keys = new Set();
  let p = place(),
    last = "",
    enabled = false,
    frame = 0,
    time = 0;
  let lookId = null,
    stickId = null,
    x = 0,
    y = 0,
    sx = 0,
    sy = 0,
    vx = 0,
    vz = 0;
  let scale = 1,
    slow = 0;

  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const budget = matchMedia("(pointer:coarse)").matches ? 795000 : 1580000;
    const ratio = scale * Math.min(window.devicePixelRatio, 1.6, Math.sqrt(budget / (w * h)));
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    schedule();
  }
  function schedule() {
    if (enabled && !document.hidden && !frame) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    const gap = time ? now - time : 16;
    const dt = clamp(gap, 0.001, 65) / 1000;
    time = now;
    const turn = keys.has("ArrowRight") - keys.has("ArrowLeft");
    p.yaw += turn * dt * 2.14;
    const f =
      sy +
      Number(keys.has("KeyW") || keys.has("ArrowUp")) -
      Number(keys.has("KeyS") || keys.has("ArrowDown"));
    const r = sx + keys.has("KeyD") - keys.has("KeyA");
    const speed = 3.65 / Math.max(1, Math.hypot(f, r));
    const sin = Math.sin(p.yaw),
      cos = Math.cos(p.yaw);
    const smoothing = 1 - Math.exp(-dt * 21);
    vx += ((f * sin + r * cos) * speed - vx) * smoothing;
    vz += ((r * sin - f * cos) * speed - vz) * smoothing;
    move(p, vx * dt, vz * dt);
    scene.draw(p);
    arrow.setAttribute("transform", `translate(${p.x} ${p.z}) rotate(${(p.yaw * 180) / Math.PI})`);
    const room = roomAt(p);
    const landing = p.z <= -6.15 && p.x < -0.5;
    const key = room + "/" + p.level + "/" + landing;
    if (key !== last) {
      update({ room, level: p.level, landing });
      last = key;
    }
    const moving = turn || f || r || Math.abs(vx) + Math.abs(vz) > 0.012;
    if (moving || lookId !== null) {
      // Reduce fragment work on devices that struggle during continuous motion.
      slow = gap > 32 ? slow + 1 : Math.max(0, slow - 1);
      if (slow >= 5 && scale > 0.5) {
        scale = Math.max(0.5, scale * (gap > 65 ? 0.55 : 0.78));
        slow = 0;
        resize();
      }
    }
    if (moving) schedule();
    else {
      time = 0;
      vx = vz = 0;
    }
  }
  function releaseStick() {
    stickId = null;
    sx = sy = 0;
    stick.firstElementChild.style.transform = "";
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = time = 0;
    keys.clear();
    releaseStick();
    lookId = null;
    vx = vz = 0;
  }
  listen(window, "blur", stop);
  listen(document, "visibilitychange", () => (document.hidden ? stop() : schedule()));
  listen(window, "keydown", (e) => {
    if (!enabled || e.ctrlKey || e.altKey || e.metaKey || !actions.has(e.code)) return;
    e.preventDefault();
    if (e.code === "KeyE") {
      const id = roomAt(p);
      if (!e.repeat && id >= 0 && id < 5) open(id);
      return;
    }
    keys.add(e.code);
    schedule();
  });
  listen(window, "keyup", (e) => keys.delete(e.code));
  listen(canvas, "pointerdown", (e) => {
    if (!enabled || lookId !== null || e.button !== 0) return;
    lookId = e.pointerId;
    canvas.setPointerCapture(lookId);
    x = e.clientX;
    y = e.clientY;
  });
  listen(canvas, "pointermove", (e) => {
    if (e.pointerId !== lookId) return;
    const sensitivity = e.pointerType === "mouse" ? 0.0048 : 2.55 / Math.min(530, canvas.clientWidth);
    p.yaw += (e.clientX - x) * sensitivity;
    p.pitch = clamp(p.pitch - (e.clientY - y) * sensitivity, -1.05, 0.95);
    x = e.clientX;
    y = e.clientY;
    schedule();
  });
  listen(canvas, "lostpointercapture", (e) => {
    if (e.pointerId === lookId) lookId = null;
  });
  function steer(e) {
    if (e.pointerId !== stickId) return;
    const box = stick.getBoundingClientRect(),
      radius = box.width * 0.34;
    const dx = e.clientX - box.left - box.width / 2,
      dy = e.clientY - box.top - box.height / 2;
    const divisor = Math.max(radius, Math.hypot(dx, dy));
    sx = dx / divisor;
    sy = -dy / divisor;
    stick.firstElementChild.style.transform = `translate(${sx * radius}px, ${-sy * radius}px)`;
    schedule();
  }
  listen(stick, "pointerdown", (e) => {
    if (!enabled || stickId !== null || e.button !== 0) return;
    stickId = e.pointerId;
    stick.setPointerCapture(stickId);
    steer(e);
  });
  listen(stick, "pointermove", steer);
  listen(stick, "lostpointercapture", (e) => {
    if (e.pointerId === stickId) releaseStick();
  });
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    jump(index) {
      stop();
      p = place(index);
      schedule();
    },
    setEnabled(value) {
      enabled = value;
      if (value) schedule();
      else stop();
    },
    dispose() {
      enabled = false;
      stop();
      observer.disconnect();
      abort.abort();
      scene.dispose();
    },
  };
}
