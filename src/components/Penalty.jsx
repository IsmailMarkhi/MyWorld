import { useState, useRef, useEffect } from "react";

const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi));
const spot = { x: 180, y: 238 };
const initial = {
  round: 0,
  score: 0,
  message: "Five shots · Aim inside the white posts",
};
function Keeper({ x, y, angle, reach }) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle})`}
      strokeLinecap="round"
    >
      {[1, -1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <path
            d="M4 6L12 18L14 31"
            stroke="#13223a"
            strokeWidth="8"
            fill="none"
          />
          <path d="M13 22L14 31" stroke="#eb7725" strokeWidth="6" />
          <path d="M13 32L18 32" stroke="#101924" strokeWidth="5" />
          <path
            d={`M7 -13 L17 ${-7 - 14 * reach} L22 ${3 - 34 * reach}`}
            stroke="#ff9531"
            strokeWidth="7"
            fill="none"
          />
          <path
            d={`M22 ${3 - 34 * reach}l2 ${4 - 10 * reach}`}
            stroke="#fffde6"
            strokeWidth="8"
          />
        </g>
      ))}
      <path fill="#ff8d1e" d="M-11 -15Q0 -21 11 -15L8 5H-8Z" />
      <path stroke="#321a12" strokeWidth="2" d="M-2 -9L1 -11V-3" />
      <rect x="-8" y="3" width="16" height="8" rx="2" fill="#14253a" />
      <ellipse cy="-22" rx="6" ry="7" fill="#ae6240" />
      <path fill="#201513" d="M-6 -22Q-8 -32 4 -29L7 -23L2 -25Z" />
    </g>
  );
}
// Keep the collision geometry in the same coordinate system as the keeper.
function pose({ x, y, duration }, t) {
  const dir = clamp((x - 180) / 60, -1, 1);
  const p = clamp((duration * t - 185) / 445, 0, 1);
  return {
    x: 180 + dir * Math.min(93, Math.abs(x - 180)) * p,
    y: 110 + clamp(y - 99, -30, 8) * p - 10 * Math.sin(Math.PI * p),
    angle: dir * p * 76,
    reach: p,
  };
}
function saves(shot) {
  const k = pose(shot, 1),
    a = (k.angle * Math.PI) / 180;
  const dx = shot.x - k.x,
    dy = shot.y - k.y;
  const u = Math.abs(dx * Math.cos(a) + dy * Math.sin(a)),
    v = dy * Math.cos(a) - dx * Math.sin(a);
  return (
    (u < 15 && v > -31 && v < 34) ||
    (u < 30 && u > 5 && v >= -16 - 29 * k.reach && v <= 10 - 22 * k.reach)
  );
}
export default function Penalty() {
  const [game, set] = useState(initial),
    [aim, target] = useState(null),
    [flight, frame] = useState(null);
  const drag = useRef(null),
    raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const busy = !!flight && flight.t < 1.45;
  function shoot({ x, y }, duration) {
    if (busy || game.round === 5) return;
    const shot = { x, y, duration };
    const result =
      x < 38 || x > 322 || y < 51 || y > 139
        ? "Miss"
        : saves(shot)
          ? "Saved"
          : "Goal";
    const start = performance.now();
    target(null);
    function tick(now) {
      const t = Math.min(1.45, (now - start) / duration);
      frame({ ...shot, t, result });
      if (t < 1.45) raf.current = requestAnimationFrame(tick);
      else
        set({
          score: game.score + Number(result === "Goal"),
          round: game.round + 1,
          message: result + " · " + Math.round(39600 / duration) + " km/h",
        });
    }
    tick(start);
  }
  function point(e) {
    const r = e.currentTarget.getBoundingClientRect();
    return {
      x: clamp(((e.clientX - r.left) * 360) / r.width, 0, 360),
      y: clamp(((e.clientY - r.top) * 280) / r.height, 0, 280),
    };
  }
  const t = flight?.t ?? 0,
    p = Math.min(t, 1),
    k = pose(flight || { x: 180, y: 110, duration: 600 }, p);
  const ball = flight && (!aim || busy) ? flight : spot;
  const settle = clamp((t - 1) / 0.45, 0, 1);
  k.y +=
    (110 + 18 * Math.abs(Math.sin((k.angle * Math.PI) / 180)) - k.y) *
    settle *
    settle;
  const rebound = Math.max(0, t - 1) * (ball.result === "Saved" ? 1 : 0);
  const x =
    180 +
    (ball.x - 180) * p -
    rebound * (ball.x - 180) * 0.5 +
    (ball.result === "Miss" ? (ball.x - 180) * settle * 0.3 : 0);
  const y =
    238 +
    (ball.y - 238) * p -
    95 * p * (1 - p) +
    settle * settle * ((ball.result === "Saved" ? 175 : 138) - ball.y) -
    rebound * 32 * (1 - settle);
  return (
    <div className="room-kit">
      <strong>
        MARKHI 10 · {game.score} {game.score === 1 ? "goal" : "goals"} /{" "}
        {game.round} {game.round === 1 ? "shot" : "shots"}
      </strong>
      <svg
        viewBox="0 0 360 280"
        aria-label="Penalty kick. Drag the ball to aim or use arrow keys and Space."
        tabIndex={0}
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          borderRadius: 14,
          touchAction: "none",
          cursor: "crosshair",
          userSelect: "none",
        }}
        onPointerDown={(e) => {
          const q = point(e);
          if (
            busy ||
            game.round === 5 ||
            !e.isPrimary ||
            e.button !== 0 ||
            Math.hypot(q.x - 180, q.y - 238) > 42
          )
            return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { id: e.pointerId, start: performance.now() };
          frame(null);
          target(q);
        }}
        onPointerMove={(e) => {
          if (drag.current?.id === e.pointerId) target(point(e));
        }}
        onLostPointerCapture={() => {
          if (drag.current) {
            drag.current = null;
            target(null);
          }
        }}
        onPointerUp={(e) => {
          if (drag.current?.id !== e.pointerId) return;
          const q = point(e),
            ms = performance.now() - drag.current.start;
          drag.current = null;
          target(null);
          if (q.y < 182) shoot(q, clamp(315 + ms * 0.47, 350, 830));
        }}
        onKeyDown={(e) => {
          if (busy || game.round === 5 || e.repeat) return;
          const q = aim || { x: 180, y: 98 };
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            shoot(q, 490);
          } else if (e.key.startsWith("Arrow")) {
            e.preventDefault();
            frame(null);
            target({
              x: clamp(
                q.x + ({ ArrowLeft: -16, ArrowRight: 16 }[e.key] || 0),
                10,
                350,
              ),
              y: clamp(
                q.y + ({ ArrowUp: -12, ArrowDown: 12 }[e.key] || 0),
                20,
                155,
              ),
            });
          }
        }}
      >
        <defs>
          <linearGradient id="dusk" x2="0" y2="1">
            <stop stopColor="#142343" />
            <stop offset=".45" stopColor="#fa9961" />
            <stop offset=".46" stopColor="#40845a" />
            <stop offset="1" stopColor="#092e27" />
          </linearGradient>
          <pattern
            id="meshGoal"
            width="9"
            height="9"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 9V0H9" stroke="#fff9" fill="none" />
          </pattern>
          <radialGradient id="leather" cx=".3" cy=".25" r=".75">
            <stop stopColor="white" />
            <stop offset=".7" stopColor="#e6e8da" />
            <stop offset="1" stopColor="#869499" />
          </radialGradient>
        </defs>
        <rect width="360" height="280" fill="url(#dusk)" />
        <path
          fill="#442e36"
          d="M0 130V82H32V98H64V89H90V104H134V92H169V98H247V79H261V65L268 55L275 65V91H294V85H317V100H360V130Z"
        />
        <path
          stroke="#fff7"
          fill="none"
          d="M0 145H360M0 188H360M77 145L10 188M283 145L350 188"
        />
        <path
          d="M32 144V45H328V144"
          stroke="ivory"
          strokeWidth="5"
          fill="url(#meshGoal)"
        />
        <ellipse cx={k.x} cy="145" rx="25" ry="4" fill="#001b2180" />
        <Keeper {...k} />
        {aim && (
          <g stroke="#ffdf88" fill="none" strokeWidth="2">
            <path
              strokeDasharray="4 5"
              d={`M180 238Q${(180 + aim.x) / 2} ${(238 + aim.y) / 2 - 47.5} ${aim.x} ${aim.y}`}
            />
            <circle cx={aim.x} cy={aim.y} r="11" />
          </g>
        )}
        <ellipse
          cx={x}
          cy={259 - 113 * p + rebound * 80}
          rx={22 - p * 15}
          ry="4"
          fill="#00151799"
        />
        <g
          transform={`translate(${x} ${y}) scale(${1 - p * 0.72 + rebound * 0.6}) rotate(${720 * p})`}
        >
          <circle r="21" fill="url(#leather)" />
          <path
            fill="#142339"
            d="M0 -8L8 -2L5 7H-5L-8 -2Z M-6 -20H6L3 -16H-3Z M-20 -7L-15 -6L-14 0L-20 4Z M20 -7L15 -6L14 0L20 4Z M-15 14L-9 12L-6 19Z M15 14L9 12L6 19Z"
          />
        </g>
      </svg>
      <output aria-live="polite">{busy ? "In flight…" : game.message}</output>
      {game.round === 5 ? (
        <button
          onClick={() => {
            frame(null);
            set(initial);
          }}
        >
          Play again
        </button>
      ) : (
        <small>
          Drag from the ball to your target and release. Swipe faster for power.
          Keyboard players can aim with arrows and shoot with Space.
        </small>
      )}
    </div>
  );
}
