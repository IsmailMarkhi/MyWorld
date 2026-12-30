import { useEffect, useRef, useState } from "react";
import { Map, X, ArrowUpRight, Footprints, Move, DoorOpen } from "lucide-react";
import { rooms } from "./layout";

const floors = ["Ground floor", "First floor", "Rooftop"];
const actions = [
  "Use the computer",
  "Try the AI prompt",
  "Make a storyboard",
  "Plan a launch",
  "View tactics",
];
export default function Walk({ active, onRoom, onExit }) {
  const dialog = useRef(null),
    canvas = useRef(null),
    arrow = useRef(null),
    stick = useRef(null),
    controller = useRef(null);
  const [cpu, setCpu] = useState(false);
  const [status, setStatus] = useState("loading");
  const [{ room, level, landing }, update] = useState({ room: 5, level: 0 });
  const [menu, setMenu] = useState(false);
  const ready = status === "ready";
  const fallback = status === "fallback";
  const action = actions[room];
  useEffect(() => {
    const node = dialog.current,
      target = canvas.current;
    let disposed = false;
    function cleanup() {
      controller.current?.dispose();
      controller.current = null;
    }
    function unavailable() {
      if (disposed) return;
      cleanup();
      if (cpu) setStatus("fallback");
      else {
        setMenu(false);
        setStatus("loading");
        setCpu(true);
      }
    }
    node.showModal();
    target.addEventListener("webglcontextlost", unavailable);
    Promise.all([import("./controller"), cpu ? import("./software") : import("./renderer")])
      .then(([{ startWalk }, engine]) => {
        if (disposed) return;
        controller.current = startWalk({
          canvas: target,
          render: cpu ? engine.software : engine.renderer,
          unavailable,
          stick: stick.current,
          arrow: arrow.current,
          update,
          open: onRoom,
        });
        setStatus("ready");
      })
      .catch(unavailable);
    return () => {
      disposed = true;
      target.removeEventListener("webglcontextlost", unavailable);
      cleanup();
      node.close();
    };
  }, [onRoom, cpu]);
  useEffect(() => {
    controller.current?.setEnabled(active && ready && !menu);
  }, [active, ready, menu]);
  function leave() {
    dialog.current.close();
    onExit();
  }
  function go(i) {
    if (fallback) {
      onRoom(i);
      return;
    }
    controller.current?.jump(i);
    setMenu(false);
    dialog.current.querySelector(".walk-map").focus({ preventScroll: true });
  }
  const tip =
    room === -1
      ? "Follow the stairs to the landing"
      : landing
        ? "Step off the stairs to the east"
        : level === 0
          ? "Studio to the west · Shop to the east"
          : "Code desk to the west · AI lab to the east";
  return (
    <dialog
      className="walk-view"
      aria-label="Walk through Ismail’s house"
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        if (menu && !fallback) setMenu(false);
        else leave();
      }}
    >
      <canvas
        key={cpu ? "cpu" : "gpu"}
        ref={canvas}
        aria-label="3D interior. Use WASD to walk and the left and right arrows to turn. Choose Rooms to jump directly."
      />
      <div className="walk-hud">
        <div className="walk-location" role="status">
          <small>{ready ? floors[level] : "Ismail Markhi"}</small>
          <strong>{ready ? (rooms[room]?.name ?? "Stairs") : "House tour"}</strong>
        </div>
        {ready && (
          <button className="walk-map" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <Map size={18} />
            Rooms
          </button>
        )}
        <button className="walk-exit" aria-label="Exit 3D tour" onClick={leave}>
          <X size={22} />
        </button>
      </div>
      {status === "loading" && (
        <p role="status" className="walk-loading">
          Opening the house…
        </p>
      )}
      <div className="walk-controls" hidden={!ready || menu}>
        <div ref={stick} aria-hidden="true" className="walk-stick">
          <span>
            <Move size={20} />
          </span>
        </div>
        {action ? (
          <button className="walk-action" aria-keyshortcuts="E" onClick={() => onRoom(room)}>
            {action}
            <ArrowUpRight size={18} />
            <kbd>E</kbd>
          </button>
        ) : (
          <div className="walk-tip">
            <strong>{tip}</strong>
            <span className="walk-keys">WASD to walk · Drag or use ← → to look</span>
            <span className="walk-touch">Use the stick to walk · Swipe to look</span>
          </div>
        )}
        <svg className="walk-plan" viewBox="-10.4 -9 20.8 15" aria-hidden="true">
          <rect
            x="-9.4"
            y="-8"
            width="18.8"
            height="13"
            rx=".35"
            fill="#ede2c6"
            fillOpacity=".2"
            stroke="#fff2d6"
            strokeWidth=".18"
          />
          {level < 2 ? (
            <path
              d="M-3.6 -8V-1 M3.6 -8V-1 M-3.6 2.5V5 M3.6 2.5V5 M-9.4 -4.58H-3.6 M9.4 -4.58H3.6"
              fill="none"
              stroke="#ffefce"
              strokeWidth=".24"
            />
          ) : (
            <rect x=".6" y="-7" width="8" height="11" fill="#79cba8" opacity=".65" />
          )}
          <path
            d="M-2 -6.15V-1.15"
            stroke="#fff2d6"
            strokeDasharray=".32 .23"
            strokeWidth="2.8"
            opacity=".7"
          />
          <path
            ref={arrow}
            d="M0 -1.3 L.95 .9 0 .56 -.95 .9Z"
            fill="#ff540e"
            stroke="white"
            strokeWidth=".22"
          />
        </svg>
      </div>
      {(menu || fallback) && (
        <section className="walk-picker">
          <h2>{fallback ? "Explore without 3D" : "Jump to a room"}</h2>
          <p>
            {cpu && !fallback && "Lightweight 3D · "}
            {fallback
              ? "The 3D view couldn’t load here. All five activities are available below."
              : "Walk through the arches or take the tiled stairs to the next floor."}
          </p>
          {[5, 2, 3, 6, 0, 1, 4]
            .filter((i) => !fallback || i < 5)
            .map((i) => (
              <button
                key={i}
                aria-current={!fallback && room === i ? "location" : undefined}
                onClick={() => go(i)}
              >
                {i < 5 ? <DoorOpen size={17} /> : <Footprints size={17} />} {rooms[i].name}
                <small>{floors[rooms[i].level]}</small>
              </button>
            ))}
        </section>
      )}
    </dialog>
  );
}
