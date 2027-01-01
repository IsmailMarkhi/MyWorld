import { useRef, useState, useEffect } from "react";
import { kick, aimAt } from "../walk/football";
import { clamp } from "../walk/layout";

export default function Penalty({ match, exit, refresh }) {
  const surface = useRef(null),
    drag = useRef(null);
  const [aim, setAim] = useState(null),
    [shot, setShot] = useState(null),
    [history, record] = useState([]);
  const [portrait, show] = useState(false);
  const busy = !!shot;
  const end = history.length === 5;
  useEffect(() => {
    surface.current.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (!shot) return;
    const timer = setTimeout(() => {
      record((list) => [...list, shot.result]);
      match.shot = null;
      setShot(null);
      refresh();
    }, 2120);
    return () => clearTimeout(timer);
  }, [shot, match, refresh]);
  function shoot(q, ms) {
    if (match.shot || end) return;
    const r = surface.current.getBoundingClientRect();
    const target = aimAt(q.x, q.y, r.width / r.height);
    match.shot = kick(target, ms);
    setShot(match.shot);
    setAim(null);
    refresh();
  }
  function point(e) {
    const r = surface.current.getBoundingClientRect();
    return {
      x: clamp((e.clientX - r.left) / r.width, 0, 1),
      y: clamp((e.clientY - r.top) / r.height, 0, 1),
    };
  }
  return (
    <>
      <div
        ref={surface}
        className="kick-surface"
        role="application"
        tabIndex={0}
        aria-label="Rooftop penalties. Swipe toward the goal or use arrow keys and Space."
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0 || busy || portrait || end) return;
          e.currentTarget.focus();
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { ...point(e), id: e.pointerId, start: performance.now() };
        }}
        onPointerMove={(e) => {
          if (drag.current?.id === e.pointerId) setAim(point(e));
        }}
        onPointerUp={(e) => {
          const start = drag.current;
          if (start?.id !== e.pointerId) return;
          drag.current = null;
          const q = point(e);
          if (start.y - q.y > 0.035) shoot(q, performance.now() - start.start);
          else setAim(null);
        }}
        onLostPointerCapture={() => {
          if (drag.current) {
            drag.current = null;
            setAim(null);
          }
        }}
        onKeyDown={(e) => {
          if (busy || portrait || end) return;
          const a = aim || { x: 0.5, y: 0.4 };
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            if (!e.repeat) shoot(a, 400);
          }
          if (e.key.startsWith("Arrow")) {
            e.preventDefault();
            setAim({
              x: clamp(a.x + ({ ArrowLeft: -0.024, ArrowRight: 0.024 }[e.key] || 0), 0, 1),
              y: clamp(a.y + ({ ArrowUp: -0.016, ArrowDown: 0.016 }[e.key] || 0), 0, 1),
            });
          }
        }}
      >
        {aim && <span style={{ left: aim.x * 100 + "%", top: aim.y * 100 + "%" }} />}
      </div>
      <div className="kick-score">
        <button
          disabled={busy}
          aria-label="View MARKHI 10"
          aria-pressed={portrait}
          onClick={() => {
            match.closeup = !portrait;
            show(!portrait);
            refresh();
            surface.current.focus();
          }}
        >
          {portrait ? "Return" : "MARKHI 10"}
        </button>
        <output>
          {history.filter((v) => v === "Goal").length} goals · {history.length}/5
        </output>
        <button onClick={exit}>Back to roof</button>
      </div>
      <div className="kick-help" role="status">
        {portrait ? (
          "Ismail Markhi · 10"
        ) : busy ? (
          "MARKHI · 10"
        ) : end ? (
          <button
            aria-label="Play again"
            onClick={() => {
              record([]);
              surface.current.focus();
            }}
          >
            {history.at(-1)} · Play again
          </button>
        ) : (
          <>
            {history.length > 0 && <b>{history.at(-1)} · </b>}Swipe up to the goal or aim with arrows and
            press Space
          </>
        )}
      </div>
    </>
  );
}
