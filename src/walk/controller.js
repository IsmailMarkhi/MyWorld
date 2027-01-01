import { matchCamera } from "./football";
import { camera } from "./life";
import { place, move, roomAt, clamp } from "./layout";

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
  "ShiftLeft",
  "ShiftRight",
]);

export function startWalk({ canvas, stick, arrow, update, open, render, unavailable }) {
  const scene = render(canvas);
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
    slow = 0,
    fast = 0;
  const coarse = matchMedia("(pointer:coarse)").matches;
  const budget = scene.software ? (coarse ? 98000 : 162000) : coarse ? 680000 : 1500000;
  let stickBox,
    timer = 0,
    phase = 0,
    step = 0,
    started = 0,
    clock = 0,
    drift = 0;
  let options = {};
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ambient() {
    if (options.match || !enabled || document.hidden || reduced || options.eco) return;
    timer = setTimeout(schedule, scene.software ? 100 : 55);
  }

  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;

    const ratio =
      (options.eco ? 0.72 : 1) *
      scale *
      Math.min(window.devicePixelRatio, 1.6, Math.sqrt(budget / (w * h)));
    const width = Math.max(1, Math.round(w * ratio)),
      height = Math.max(1, Math.round(h * ratio));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (enabled && !document.hidden && !frame) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    const gap = time ? now - time : 16;
    const dt = clamp(gap, 0.001, 65) / 1000;
    time = now;
    if (!started) started = now;
    const opening = reduced ? 1 : clamp((now - started) / 1150, 0, 1);
    if (!reduced) clock = now * 0.001;
    if (options.tour && !reduced) {
      const sweep = 0.36 * Math.sin((now - started) * 0.00066);
      p.yaw += sweep - drift;
      drift = sweep;
    }
    const turn = keys.has("ArrowRight") - keys.has("ArrowLeft");
    p.yaw += turn * dt * 2.14;
    const f =
      sy +
      Number(keys.has("KeyW") || keys.has("ArrowUp")) -
      Number(keys.has("KeyS") || keys.has("ArrowDown"));
    const r = sx + keys.has("KeyD") - keys.has("KeyA");
    const speed =
      (options.seated
        ? 0
        : keys.has("ShiftLeft") || keys.has("ShiftRight") || options.run
          ? 5.6
          : 3.65) / Math.max(1, Math.hypot(f, r));
    const sin = Math.sin(p.yaw),
      cos = Math.cos(p.yaw);
    const smoothing = 1 - Math.exp(-dt * 21);
    vx += ((f * sin + r * cos) * speed - vx) * smoothing;
    vz += ((r * sin - f * cos) * speed - vz) * smoothing;
    const ox = p.x,
      oz = p.z;
    move(p, vx * dt, vz * dt);
    const travel = Math.hypot(ox - p.x, oz - p.z);
    phase += travel * 4.1;
    step += travel;
    if (step > 0.74) {
      step = 0;
      options.foot?.();
    }
    try {
      scene.draw(
        options.match
          ? matchCamera(options.match, now, canvas.width / canvas.height)
          : camera(p, options, phase, Math.min(1, travel / dt / 3), clock, opening),
      );
    } catch {
      unavailable();
      return;
    }
    arrow.setAttribute("transform", `translate(${p.x} ${p.z}) rotate(${(p.yaw * 180) / Math.PI})`);
    const room = roomAt(p);
    const landing = p.z <= -6.15 && p.x < -0.5;
    const key = room + "/" + p.level + "/" + landing;
    if (key !== last) {
      update({ room, level: p.level, landing });
      last = key;
    }
    const moving =
      (options.match?.shot && now - options.match.shot.start < 2150) ||
      turn ||
      f ||
      r ||
      Math.abs(vx) + Math.abs(vz) > 0.012;
    if (moving || lookId !== null) {
      // Reduce fragment work on devices that struggle during continuous motion.
      slow = gap > 27 ? slow + 1 : Math.max(0, slow - 1);
      fast = gap < 19 ? fast + 1 : 0;
      if ((slow >= 5 && scale > 0.5) || (fast >= 90 && scale < 1)) {
        scale = clamp(scale * (slow >= 5 ? 0.78 : 1.12), 0.5, 1);
        slow = fast = 0;
        resize();
      }
    }
    if (moving || opening < 1 || (options.tour && !reduced && !options.eco)) schedule();
    else {
      ambient();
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
    clearTimeout(timer);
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
    if (
      options.match ||
      options.portrait ||
      !enabled ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      !actions.has(e.code)
    )
      return;
    e.preventDefault();
    if (e.code === "KeyE") {
      const id = roomAt(p);
      if (!e.repeat && id >= 0 && id !== 5 && id !== 6) open(id);
      return;
    }
    keys.add(e.code);
    schedule();
  });
  listen(window, "keyup", (e) => keys.delete(e.code));
  listen(canvas, "pointerdown", (e) => {
    if (options.match || options.portrait || !enabled || lookId !== null || e.button !== 0) return;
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
    const box = stickBox,
      radius = box.width * 0.34;
    const dx = e.clientX - box.left - box.width / 2,
      dy = e.clientY - box.top - box.height / 2;
    if (Math.hypot(dx, dy) < radius * 0.09) {
      sx = sy = 0;
      stick.firstElementChild.style.transform = "";
      return;
    }
    const divisor = Math.max(radius, Math.hypot(dx, dy));
    sx = dx / divisor;
    sy = -dy / divisor;
    stick.firstElementChild.style.transform = `translate(${sx * radius}px, ${-sy * radius}px)`;
    schedule();
  }
  listen(stick, "pointerdown", (e) => {
    if (!enabled || stickId !== null || e.button !== 0) return;
    stickBox = stick.getBoundingClientRect();
    stickId = e.pointerId;
    stick.setPointerCapture(stickId);
    steer(e);
  });
  listen(stick, "pointermove", steer);
  listen(stick, "lostpointercapture", (e) => {
    if (e.pointerId === stickId) releaseStick();
  });
  const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
  observer?.observe(canvas);
  listen(window, "resize", () => {
    stop();
    resize();
  });
  listen(window, "focus", schedule);
  resize();
  return {
    refresh: schedule,
    configure(settings) {
      if (settings.match !== options.match) {
        stop();
        if (settings.match) p = place(4);
      }
      // Give the chase camera space when changing modes against the entrance wall.
      if (settings.third && !options.third && Math.abs(p.x) < 0.1 && p.z > 4 && Math.abs(p.yaw) < 0.1) {
        move(p, 0, -2.2);
      }
      options = settings;
      resize();
    },
    jump(index) {
      drift = 0;
      stop();
      p = place(index);
      if (!reduced)
        canvas.animate?.([{ opacity: 0.22 }, { opacity: 1 }], { duration: 380, easing: "ease-out" });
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
      observer?.disconnect();
      abort.abort();
      scene.dispose();
    },
  };
}
