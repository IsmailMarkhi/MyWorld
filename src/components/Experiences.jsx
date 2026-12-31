import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { classify } from "./intent";

function Desk() {
  const [input, set] = useState("help"),
    [output, show] = useState("Try help, stack, whoami or status.");
  const commands = {
    help: "stack · whoami · status · clear",
    stack: "React / TypeScript / Laravel / MySQL",
    whoami: "Ismail Markhi · Full-stack developer in Morocco",
    status: "Offline demo · No server access",
    clear: "",
  };
  return (
    <form
      className="room-kit"
      onSubmit={(e) => {
        e.preventDefault();
        const key = input.toLowerCase().trim();
        show(Object.hasOwn(commands, key) ? commands[key] : "Unknown command. Type help.");
        set("");
      }}
    >
      <label>
        Portfolio terminal
        <input maxLength={60} value={input} onChange={(e) => set(e.target.value)} autoComplete="off" />
      </label>
      <button>Run command</button>
      <output>{output}</output>
    </form>
  );
}
function Experiment() {
  const [value, set] = useState("My download link expired.");
  const { words, route } = classify(value);
  return (
    <div className="room-kit">
      <label>
        Test a support request
        <input maxLength={250} value={value} onChange={(e) => set(e.target.value)} />
      </label>
      <output>
        {["File access", "Refund", "Licensing"][route] ?? "Human review"} ·{" "}
        {words.join(", ") || "No keywords"}
      </output>
      <small>Local classifier trained on nine samples. Try a refund or a licence question.</small>
    </div>
  );
}
function Cut() {
  const [clips, set] = useState(["Find space", "Beat the defender", "Finish first time"]);
  const [at, seek] = useState(0),
    [playing, play] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => {
      if (at === 2) play(false);
      else seek(at + 1);
    }, [3000, 8000, 4000][at]);
    return () => clearTimeout(id);
  }, [at, playing]);
  return (
    <div className="room-kit">
      <strong>15-second rough cut</strong>
      <div className={"cut clip" + at + (playing ? " playing" : "")}>
        <span>⚽</span>
        <b>{clips[at]}</b>
      </div>
      {clips.map((text, i) => (
        <label key={i}>
          {["Hook · 3s", "Action · 8s", "Close · 4s"][i]}
          <input
            value={text}
            maxLength={58}
            onFocus={() => {
              seek(i);
              play(false);
            }}
            onChange={(e) => set(clips.map((v, k) => (k === i ? e.target.value : v)))}
          />
        </label>
      ))}
      <button
        onClick={() => {
          if (!playing) seek(0);
          play(!playing);
        }}
      >
        {playing ? "Stop preview" : "Play 15s preview"}
      </button>
      <a
        download="storyboard.txt"
        href={
          "data:text/plain;charset=utf-8," +
          encodeURIComponent(clips.map((v, i) => ["00–03", "03–11", "11–15"][i] + " " + v).join("\n"))
        }
      >
        Save shot list
      </a>
    </div>
  );
}
function Launch() {
  const [n, set] = useState(500),
    [rate, change] = useState(3),
    [name, title] = useState("Football planner");
  return (
    <div className="room-kit">
      <label>
        Digital product
        <input value={name} maxLength={40} onChange={(e) => title(e.target.value)} />
      </label>
      <label>
        Visitors · {n}
        <input
          type="range"
          min="100"
          max="5000"
          step="100"
          value={n}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <label>
        Signup rate · {rate}%
        <input type="range" min="1" max="20" value={rate} onChange={(e) => change(+e.target.value)} />
      </label>
      <output>
        {name} · {Math.round((n * rate) / 100)} projected signups
      </output>
      <small>Scenario only. No customer data collected.</small>
    </div>
  );
}
function Penalty() {
  const [game, set] = useState({ round: 0, score: 0 }),
    [busy, lock] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => lock(false), 720);
    return () => clearTimeout(id);
  }, [busy]);
  function shoot(aim) {
    const keeper = Math.floor(Math.random() * 3);
    lock(true);
    set({ aim, keeper, round: game.round + 1, score: game.score + Number(keeper !== aim) });
  }
  return (
    <div className="room-kit">
      <strong>
        Roof cup · {game.score} goals / {game.round} shots
      </strong>
      <div className="mini-pitch" key={game.round} aria-hidden="true">
        <div className="net"></div>
        <i className={"keeper lane" + game.keeper}>◆</i>
        <span className={"shot lane" + game.aim}>⚽</span>
      </div>
      <output>
        {!game.round
          ? "Pick a corner. Five shots."
          : busy
            ? "In flight…"
            : game.aim === game.keeper
              ? "Saved!"
              : "Goal!"}
      </output>
      <div className="aim">
        {game.round < 5 ? (
          ["Left", "Centre", "Right"].map((v, i) => (
            <button key={v} disabled={busy} onClick={() => shoot(i)}>
              {v}
            </button>
          ))
        ) : (
          <button disabled={busy} onClick={() => set({ round: 0, score: 0 })}>
            Play again
          </button>
        )}
      </div>
    </div>
  );
}
export function Library() {
  return (
    <div className="room-kit">
      {[
        ["Training", "Full-stack development at ISTA Hay Riad."],
        ["Practice", "Angular and TypeScript with Gemeni IT."],
        ["Now learning", "AI engineering, model evaluation and German."],
      ].map(([t, v]) => (
        <details key={t}>
          <summary>{t}</summary>
          <p>{v}</p>
        </details>
      ))}
      <Link to="/about">Read my background →</Link>
    </div>
  );
}
export function Meeting() {
  return (
    <div className="room-kit">
      <strong>Choose a conversation</strong>
      {["Job opportunity", "Freelance inquiry", "Automation discussion", "Internship"].map((t) => (
        <Link key={t} to={"/contact?topic=" + encodeURIComponent(t)}>
          {t} →
        </Link>
      ))}
    </div>
  );
}
const tools = [Desk, Experiment, Cut, Launch, Penalty];
export function Experience({ index, Demo }) {
  const [alt, set] = useState(index === 4);
  const Tool = tools[index];
  if (!Tool) return <Demo />;
  return (
    <div>
      <div className="switches">
        {[
          ["Computer", "Prompt", "Storyboard", "Checklist", "Tactics"][index],
          ["Terminal", "Test AI", "Edit reel", "Simulate", "Penalties"][index],
        ].map((name, i) => (
          <button key={name} aria-pressed={alt === !!i} onClick={() => set(!!i)}>
            {name}
          </button>
        ))}
      </div>
      {alt ? <Tool /> : <Demo />}
    </div>
  );
}
