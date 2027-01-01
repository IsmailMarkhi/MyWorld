import Penalty from "../components/Penalty";
import { useCallback, useEffect, useRef, useState } from "react";
import { Map, X, ArrowUpRight, Footprints, Move, DoorOpen } from "lucide-react";
import { courtyard } from "./sound";
import { rooms } from "./layout";

const floors = ["Ground floor", "First floor", "Rooftop"];
const actions = [
  "Use the computer",
  "Try the AI prompt",
  "Make a storyboard",
  "Plan a launch",
  "Play penalties",
  null,
  null,
  "Open library",
  "Meet Ismail",
];
function loadArt(src) {
  const img = new Image();
  img.src = src;
  return img.decode().then(
    () => img,
    () => null,
  );
}
const player = { name: "MARKHI", number: "10" };
export default function Walk({ startPitch, active, onRoom, onExit }) {
  const dialog = useRef(null),
    canvas = useRef(null),
    arrow = useRef(null),
    stick = useRef(null),
    controller = useRef(null);
  const art = useRef(null);
  const [cpu, setCpu] = useState(false);
  const [status, setStatus] = useState("loading");
  const [{ room, level, landing }, update] = useState({ room: 5, level: 0 });
  const [menu, setMenu] = useState(false);
  const ready = status === "ready";
  const fallback = status === "fallback";
  const action = actions[room];
  const [match, play] = useState(() =>
    startPitch
      ? { reduced: matchMedia("(prefers-reduced-motion: reduce)").matches }
      : null,
  );
  const refresh = useCallback(() => controller.current?.refresh(), []);
  const visit = useCallback(
    (i) => {
      if (i !== 4) return onRoom(i);
      setOptions((o) => ({
        ...o,
        portrait: false,
        seated: false,
        tour: false,
      }));
      play({ reduced: matchMedia("(prefers-reduced-motion: reduce)").matches });
    },
    [onRoom],
  );
  function quit() {
    play(null);
    controller.current?.jump(4);
  }
  const [options, setOptions] = useState({ third: true });
  const [seen, setSeen] = useState([]);
  const [notice, setNotice] = useState("");
  const sound = useRef(null);
  const tourIndex = useRef(0);
  const toggle = (key) => setOptions((old) => ({ ...old, [key]: !old[key] }));
  useEffect(() => () => sound.current?.close(), []);
  useEffect(() => {
    if (!ready) return;
    controller.current?.configure({
      ...options,
      match,
      foot: () => sound.current?.foot(),
    });
    const pause = () =>
      sound.current?.pause(!active || menu || document.hidden);
    pause();
    document.addEventListener("visibilitychange", pause);
    return () => document.removeEventListener("visibilitychange", pause);
  }, [active, menu, ready, options, match]);
  useEffect(() => {
    if (ready && action)
      setSeen((list) => (list.includes(room) ? list : [...list, room]));
  }, [ready, room, action]);
  useEffect(() => {
    if (!ready || !options.tour || !active || menu) return;
    const route = [2, 3, 8, 6, 7, 0, 1, 4];

    const timer = setInterval(() => {
      if (document.hidden) return;
      if (tourIndex.current >= route.length) {
        clearInterval(timer);
        setOptions((o) => ({ ...o, tour: false }));
        return;
      }
      controller.current?.jump(route[tourIndex.current++]);
    }, 4600);
    return () => clearInterval(timer);
  }, [ready, options.tour, active, menu]);
  function audio() {
    try {
      if (sound.current) {
        sound.current.close();
        sound.current = null;
      } else sound.current = courtyard();
      toggle("sound");
    } catch {
      setNotice("Audio unavailable on this device.");
    }
  }
  async function screen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else {
        await document.documentElement.requestFullscreen();
        setOptions((o) => ({ ...o, expanded: true }));
      }
    } catch {
      setNotice("Fullscreen unavailable here.");
    }
  }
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
    if (!node.open) node.showModal();
    art.current ??= Promise.all([
      loadArt("/craft.webp"),
      loadArt("/player.webp"),
    ]);
    target.addEventListener("webglcontextlost", unavailable);
    Promise.all([
      import("./controller"),
      cpu ? import("./software") : import("./renderer"),
      art.current,
    ])
      .then(([{ startWalk }, engine, [craft, face]]) => {
        if (disposed) return;
        controller.current = startWalk({
          canvas: target,
          render: (screen) =>
            (cpu ? engine.software : engine.renderer)(screen, {
              craft,
              face,
              player,
            }),
          unavailable,
          stick: stick.current,
          arrow: arrow.current,
          update,
          open: visit,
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
  }, [visit, cpu]);
  useEffect(() => {
    controller.current?.setEnabled(active && ready && !menu);
  }, [active, ready, menu]);
  function leave() {
    if (options.expanded && document.fullscreenElement)
      document.exitFullscreen().catch(() => {});
    dialog.current.close();
    onExit();
  }
  function go(i) {
    if (fallback) {
      onRoom(i);
      return;
    }
    setOptions((o) => ({ ...o, tour: false, seated: false, portrait: false }));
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
        if (match && ready) quit();
        else if (menu && !fallback) setMenu(false);
        else leave();
      }}
    >
      <canvas
        key={cpu ? "cpu" : "gpu"}
        ref={canvas}
        aria-label="3D interior. Use WASD to walk and the left and right arrows to turn. Choose Rooms to jump directly."
      />
      {match && ready && (
        <Penalty match={match} refresh={refresh} exit={quit} />
      )}
      <div className="walk-hud" hidden={!!match && ready}>
        <div className="walk-location" role="status">
          <small>{ready ? floors[level] : "Ismail Markhi"}</small>
          <strong>
            {ready ? (rooms[room]?.name ?? "Stairs") : "House tour"}
          </strong>
        </div>
        {ready && (
          <button
            className="walk-map"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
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
      {ready && options.portrait && !menu && (
        <button
          className="resume-walk"
          onClick={() =>
            setOptions((o) => ({ ...o, portrait: false, third: true }))
          }
        >
          Back to walking
        </button>
      )}
      <div
        className="walk-controls"
        hidden={!!match || !ready || menu || options.portrait}
      >
        <div ref={stick} aria-hidden="true" className="walk-stick">
          <span>
            <Move size={20} />
          </span>
        </div>
        {action ? (
          <button
            className="walk-action"
            aria-keyshortcuts="E"
            onClick={() => visit(room)}
          >
            {action}
            <ArrowUpRight size={18} />
            <kbd>E</kbd>
          </button>
        ) : (
          <div className="walk-tip">
            <strong>{tip}</strong>
            <span className="walk-keys">
              WASD to walk · Drag or use ← → to look
            </span>
            <span className="walk-touch">
              Use the stick to walk · Swipe to look
            </span>
          </div>
        )}
        <button
          className="map-tap"
          aria-label="Open floor map"
          onClick={() => setMenu(true)}
        >
          <svg
            className="walk-plan"
            viewBox="-10.4 -9 20.8 15"
            aria-hidden="true"
          >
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
              <rect
                x=".6"
                y="-7"
                width="8"
                height="11"
                fill="#79cba8"
                opacity=".65"
              />
            )}
            <path
              d="M-2 -6.15V-1.15"
              stroke="#fff2d6"
              strokeDasharray=".32 .23"
              strokeWidth="2.8"
              opacity=".7"
            />
            {rooms.map(
              (r, i) =>
                r.level === level &&
                actions[i] && (
                  <circle
                    key={i}
                    cx={r.x}
                    cy={r.z}
                    r=".56"
                    fill={seen.includes(i) ? "#63e1b4" : "#ffd082"}
                  />
                ),
            )}
            <path
              ref={arrow}
              d="M0 -1.3 L.95 .9 0 .56 -.95 .9Z"
              fill="#ff540e"
              stroke="white"
              strokeWidth=".22"
            />
          </svg>
        </button>
      </div>
      {ready && !menu && (options.tour || options.seated) && (
        <button
          className="stop-guide"
          onClick={() =>
            setOptions((o) => ({
              ...o,
              tour: false,
              seated: false,
              portrait: false,
            }))
          }
        >
          {options.tour ? "Stop tour" : "Stand up"}
        </button>
      )}
      {(menu || fallback) && (
        <section className="walk-picker">
          <h2>{fallback ? "Explore without 3D" : "Jump to a room"}</h2>
          <p>
            {cpu && !fallback && "Lightweight 3D · "}
            {fallback
              ? "The 3D view couldn’t load here. All seven activities are available below."
              : "Walk through the arches or take the tiled stairs to the next floor."}
          </p>
          {!fallback && (
            <button
              className="look-player"
              aria-label={`View avatar · ${player.name} #${player.number}`}
              onClick={() => {
                setOptions((o) => ({
                  ...o,
                  portrait: true,
                  tour: false,
                  seated: false,
                }));
                setMenu(false);
              }}
            >
              <img src="/player.webp" alt="" width="34" height="34" />
              View avatar · {player?.name} #{player?.number}
            </button>
          )}
          {!fallback && (
            <>
              <p role="status">
                {seen.length} / 7 visited ·{" "}
                {seen.length === 7
                  ? "Secret found — try “security” in the house terminal."
                  : "Gold dots mark new rooms."}
              </p>
              <div className="walk-options">
                <button
                  onClick={() => {
                    tourIndex.current = 0;
                    controller.current?.jump(5);
                    setOptions((o) => ({
                      ...o,
                      tour: true,
                      seated: false,
                      portrait: false,
                      third: false,
                    }));
                    setMenu(false);
                  }}
                >
                  Guided tour
                </button>
                <button
                  aria-pressed={!!options.day}
                  onClick={() => toggle("day")}
                >
                  {options.day ? "Sunlight" : "Lanterns"}
                </button>
                <button
                  aria-pressed={!!options.third}
                  onClick={() =>
                    setOptions((o) => ({
                      ...o,
                      third: !o.third,
                      seated: false,
                    }))
                  }
                >
                  {options.third ? "Third person" : "First person"}
                </button>
                <button
                  aria-pressed={!!options.run}
                  onClick={() => toggle("run")}
                >
                  {options.run ? "Run" : "Walk"}
                </button>
                <button
                  aria-pressed={!!options.eco}
                  onClick={() => toggle("eco")}
                >
                  {options.eco ? "Battery saver" : "Auto quality"}
                </button>
                <button aria-pressed={!!options.sound} onClick={audio}>
                  Sound {options.sound ? "on" : "off"}
                </button>
                <button
                  onClick={() => {
                    controller.current?.jump(4);
                    setOptions((o) => ({
                      ...o,
                      third: true,
                      portrait: false,
                      seated: true,
                      tour: false,
                    }));
                    setMenu(false);
                  }}
                >
                  Sit on roof
                </button>
                {document.fullscreenEnabled && (
                  <button onClick={screen}>Fullscreen</button>
                )}
              </div>
              {notice && <p role="status">{notice}</p>}
            </>
          )}
          {[5, 2, 3, 6, 0, 1, 4, 7, 8]
            .filter((i) => !fallback || actions[i])
            .map((i) => (
              <button
                key={i}
                aria-current={!fallback && room === i ? "location" : undefined}
                onClick={() => go(i)}
              >
                {actions[i] ? <DoorOpen size={17} /> : <Footprints size={17} />}{" "}
                {rooms[i].name}
                {seen.includes(i) && <span aria-hidden="true">✓</span>}
                <small>{floors[rooms[i].level]}</small>
              </button>
            ))}
        </section>
      )}
    </dialog>
  );
}
