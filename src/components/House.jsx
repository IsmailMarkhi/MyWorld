import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  CodeXml,
  Cpu,
  Clapperboard,
  ShoppingBag,
  Goal,
  X,
  Terminal,
  DoorOpen,
  Copy,
  MousePointer2,
} from "lucide-react";
import Walk from "../walk/Walk";
import { Experience, Library, Meeting } from "./Experiences";
import Knot from "./Knot";

const rooms = [
  {
    id: "desk",
    name: "Code desk",
    label: "Full-stack development",
    Icon: CodeXml,
    title: "The code desk",
    body: "I build React interfaces and Laravel APIs. My favorite part is making a complicated task feel simple on a phone. Try the little computer I keep on my desk.",
    action: "Discuss a developer role",
    topic: "Job opportunity",
    Demo: Knot,
  },
  {
    id: "lab",
    name: "AI lab",
    label: "Learning AI engineering",
    Icon: Cpu,
    title: "The AI lab",
    body: "I’m learning to build AI workflows that show where an answer came from. Try this prompt for checking product copy against the facts.",
    action: "Talk about automation",
    topic: "Automation discussion",
    Demo: Lab,
  },
  {
    id: "studio",
    name: "Studio",
    label: "Content creation & marketing",
    Icon: Clapperboard,
    title: "The studio",
    body: "I turn one customer question into a short video with a clear next step. Here's how I’d introduce a downloadable football planner in 15 seconds.",
    action: "Plan a short video",
    topic: "Content and marketing",
    Demo: Studio,
  },
  {
    id: "shop",
    name: "Shop",
    label: "Digital products & dropshipping",
    Icon: ShoppingBag,
    title: "The shop",
    body: "I design product pages around what buyers need to know. Pick an offer and check what you can already show a visitor.",
    action: "Plan a product launch",
    topic: "Product launch",
    Demo: Shop,
  },
  {
    id: "pitch",
    name: "Pitch",
    label: "Football · Second striker",
    Icon: Goal,
    title: "The rooftop pitch",
    body: "I like playing just behind the striker. I look over my shoulder, let the defender follow the ball, then run into the gap. Step through my favorite move.",
    action: "Talk football",
    topic: "Football collaboration",
    Demo: Pitch,
  },
  {
    id: "library",
    name: "Library",
    label: "Training & experience",
    title: "My library",
    body: "Open a chapter to see how I learned to build for the web.",
    topic: "Internship",
    action: "Discuss an internship",
    Demo: Library,
  },
  {
    id: "meeting",
    name: "Meeting room",
    label: "Work together",
    title: "Mint tea and a brief",
    body: "Tell me what you want to build, who will use it and when you need it.",
    topic: "Freelance inquiry",
    action: "Request a quote",
    Demo: Meeting,
  },
];

function Lab() {
  const [physical, setPhysical] = useState(false);
  const [status, setStatus] = useState("");
  const field = useRef(null);
  const text =
    "Audit this " +
    (physical ? "dropshipping" : "digital product") +
    " listing using only the facts I supply. For each claim, quote its evidence or mark it unverified. Flag missing " +
    (physical
      ? "delivery times, total cost and return terms"
      : "file format, compatibility and usage rights") +
    ". Rewrite the headline in 12 words or fewer. Never invent reviews or results.\n\nFacts: [paste here]\nListing: [paste here]";
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Prompt copied.");
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus("Select Copy on your device.");
    }
  }
  return (
    <div className="lab tool-sample">
      <div className="switches">
        {["Digital product", "Dropshipping"].map((label, i) => (
          <button
            key={label}
            aria-pressed={physical === Boolean(i)}
            onClick={() => {
              setPhysical(Boolean(i));
              setStatus("");
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <textarea ref={field} aria-label="Listing audit prompt" readOnly value={text} rows={8} />
      <button className="text-link" onClick={copy}>
        <Copy size={16} /> Copy prompt
      </button>
      <p role="status">{status || "Template only. No AI service is connected."}</p>
    </div>
  );
}
function Studio() {
  const [step, setStep] = useState(0);
  const [time, shot, words] = [
    ["00–03 s", "Freeze on a crowded penalty area.", "Where do you run when the striker has the ball?"],
    [
      "03–11 s",
      "Draw one run on the planner, then cut to the same run on the pitch.",
      "Wait for the defender to turn. Now attack the space behind him.",
    ],
    [
      "11–15 s",
      "Hold on a readable preview of the tactics sheet.",
      "Open the sample and draw your next run.",
    ],
  ][step];
  return (
    <div className="tool-sample">
      <div className="switches">
        {["Hook", "Demo", "CTA"].map((x, i) => (
          <button key={x} aria-pressed={i === step} onClick={() => setStep(i)}>
            {x}
          </button>
        ))}
      </div>
      <div className="story-frame" aria-live="polite">
        <span className="metadata">● REC &nbsp; {time}</span>
        <p>“{words}”</p>
        <small>{shot}</small>
      </div>
    </div>
  );
}
function Shop() {
  const [physical, setPhysical] = useState(false);
  const [checked, setChecked] = useState([]);
  const checks = physical
    ? [
        "I’ve inspected a sample from the supplier.",
        "The total cost includes shipping.",
        "The delivery estimate matches a test order.",
        "Buyers can find return terms and support.",
      ]
    : [
        "There’s a preview of the actual download.",
        "I list file formats and compatible apps.",
        "Usage rights and limits are clear.",
        "I tested access on a phone.",
      ];
  return (
    <div className="tool-sample">
      <div className="switches">
        {["Digital file", "Dropshipping"].map((x, i) => (
          <button
            key={x}
            aria-pressed={physical === Boolean(i)}
            onClick={() => {
              if (physical !== Boolean(i)) {
                setPhysical(Boolean(i));
                setChecked([]);
              }
            }}
          >
            {x}
          </button>
        ))}
      </div>
      {checks.map((x, i) => (
        <label className="launch-check" key={x}>
          <input
            type="checkbox"
            checked={checked.includes(i)}
            onChange={(e) =>
              setChecked(e.target.checked ? [...checked, i] : checked.filter((n) => n !== i))
            }
          />
          {x}
        </label>
      ))}
      <p role="status">
        {checked.length} / 4 checked ·{" "}
        {checked.length === 4 ? "Next, ask a buyer to test the page." : "This checklist resets on exit."}
      </p>
    </div>
  );
}
function Pitch() {
  const [step, setStep] = useState(0);
  const stages = [
    [
      "Scan",
      "I start behind the striker, outside the defender’s line of sight.",
      99,
      142,
      170,
      96,
      138,
      76,
    ],
    [
      "Move",
      "The defender steps toward the ball. I run diagonally into the open space.",
      123,
      92,
      170,
      96,
      160,
      83,
    ],
    ["Finish", "I meet the pass inside the box and aim across the keeper.", 162, 51, 171, 43, 183, 87],
  ];
  const [, copy, x, y, bx, by, dx, dy] = stages[step];
  return (
    <div className="tool-sample">
      <div className="switches">
        {stages.map(([label], i) => (
          <button key={label} aria-pressed={i === step} onClick={() => setStep(i)}>
            {label}
          </button>
        ))}
      </div>
      <svg
        className="tactics"
        viewBox="0 0 300 175"
        aria-label="Second striker run. Orange is my position, blue is the defender."
        role="img"
      >
        <path
          fill="none"
          stroke="#a6ccac"
          d="M9 170V15H291V170 M127 15V5H173V15 M73 15V83H227V15M110 15V43H190V15 M123 83Q150 114 177 83"
        />
        <path
          d="M99 142Q118 80 162 51"
          stroke="#fdd49b"
          strokeWidth="2"
          strokeDasharray="4 4"
          fill="none"
        />
        <circle cx="150" cy="24" r="6" fill="#addefe" />
        <circle cx="181" cy="102" r="8" fill="#eee6d2" />
        <circle cx={dx} cy={dy} r="7" fill="#9bdcfb" />
        <circle cx={x} cy={y} r="9" fill="#ff762f" stroke="white" strokeWidth="2" />
        <circle cx={bx} cy={by} r="4.5" fill="white" stroke="black" />
      </svg>
      <p aria-live="polite">{copy}</p>
    </div>
  );
}

function SecurityCheck({ back }) {
  const [answer, setAnswer] = useState(null);
  return (
    <div className="directory safety">
      <p className="metadata">House terminal / Defensive coding</p>
      <h2 id="scene-title" tabIndex={-1}>
        Security check
      </h2>
      <p className="body-copy">A new app accepts delivery details. Where should it validate the data?</p>
      {["Only in the browser", "On the server, with browser feedback", "Only after saving"].map(
        (choice, i) => (
          <button key={choice} aria-pressed={answer === i} onClick={() => setAnswer(i)}>
            {choice}
          </button>
        ),
      )}
      <p className="body-copy" role="status">
        {answer === null
          ? "Pick an answer."
          : (answer === 1 ? "Correct. " : "Try again. ") +
            "The server must check incoming data before using it. Browser feedback helps people fix mistakes early."}
      </p>
      <button onClick={back}>
        <ArrowLeft size={17} /> Back to terminal
      </button>
    </div>
  );
}
function Commands({ visit }) {
  const [query, setQuery] = useState("");
  const commands = [
    ...rooms.map((r, i) => ({ name: r.name, keys: r.label, index: i })),
    { name: "Security check", keys: "hacker security challenge defensive coding", index: -2 },
    { name: "Services", keys: "pricing business", to: "/services" },
    { name: "What I can do", keys: "skills tools", to: "/skills" },
    { name: "About me", keys: "training education whoami", to: "/about" },
    { name: "My vision", keys: "goals", to: "/vision" },
    { name: "Contact", keys: "hire email quote", to: "/contact" },
  ].filter((c) => (c.name + " " + c.keys).toLowerCase().includes(query.trim().toLowerCase()));
  const list = useRef(null);
  return (
    <div className="directory">
      <p className="metadata">Local navigation · Ctrl / ⌘ K</p>
      <h2 id="scene-title">House terminal</h2>
      <label>
        <Terminal size={21} />
        <input
          aria-label="Find a room or page"
          placeholder="Type code, AI, shop, hire…"
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing)
              list.current.querySelector("a,button")?.click();
          }}
        />
      </label>
      <div ref={list}>
        {commands.map((c) =>
          c.to ? (
            <Link to={c.to} key={c.to}>
              {c.name}
              <ArrowUpRight size={16} />
            </Link>
          ) : (
            <button key={c.name} onClick={() => visit(c.index)}>
              {c.name}
              <ArrowRight size={16} />
            </button>
          ),
        )}
      </div>
      {!commands.length && <p role="status">No match. Try “content” or “football”.</p>}
    </div>
  );
}

export default function House() {
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const [walking, setWalking] = useState(false);
  const visit3d = useCallback((i) => setIndex(i >= 7 ? i - 2 : i), []);
  const enter = () => setWalking(true);
  const room = rooms[index];
  const command = index === -1;
  useEffect(() => {
    function keys(e) {
      if ((e.ctrlKey || e.metaKey) && e.key?.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else setIndex(-1);
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, []);
  useEffect(() => {
    if (index === null) return;
    const node = dialog.current;
    if (!node.open) node.showModal();
    node.scrollTop = 0;
    node.querySelector(command ? "input" : "#scene-title")?.focus({ preventScroll: true });
  }, [index, command]);
  return (
    <section className="house-stage">
      <div className="container entrance">
        <div className="welcome">
          <p className="eyebrow">Interactive tour</p>
          <h2>Inside my riad</h2>
          <p className="intro-copy">
            Try the computer at my desk, plan a video in the studio, or head up to the roof for a penalty
            shootout. Find the library and meeting room in the rear galleries. Choose a room or walk
            through the house in 3D.
          </p>
          <div className="actions">
            <button className="primary-button" aria-haspopup="dialog" onClick={enter}>
              <DoorOpen size={19} /> Walk in 3D
            </button>
            <Link className="secondary" to="/#services">
              My services <ArrowRight size={17} />
            </Link>
          </div>
          <div className="extra-rooms">
            <button onClick={() => setIndex(5)} aria-haspopup="dialog">
              Library ↗
            </button>
            <button onClick={() => setIndex(6)} aria-haspopup="dialog">
              Meeting room ↗
            </button>
          </div>
          <button
            className="command-key"
            aria-haspopup="dialog"
            aria-keyshortcuts="Control+K Meta+K"
            onClick={() => setIndex(-1)}
          >
            <Terminal size={17} /> House terminal <kbd>Ctrl K</kbd>
          </button>
        </div>
        <div className="house-figure">
          <div className="model">
            <img
              src="/work/riad.webp"
              alt="A Moroccan home with a code desk, AI lab, filming studio, shop and rooftop football pitch."
              width="1254"
              height="1254"
              loading="lazy"
              fetchPriority="low"
            />
            <button
              className="door"
              aria-label="Enter through the front door"
              aria-haspopup="dialog"
              onClick={enter}
            />
            {rooms.slice(0, 5).map((item, i) => (
              <button
                key={item.id}
                className={"pin pin-" + item.id}
                aria-haspopup="dialog"
                aria-label={"Visit " + item.name}
                onClick={() => i===4?setWalking("pitch"):setIndex(i)}
              >
                <span>
                  <item.Icon size={18} />
                </span>
                <b aria-hidden="true">{item.name}</b>
              </button>
            ))}
          </div>
          <p className="map-hint">
            <MousePointer2 size={15} /> Pick a room to explore
          </p>
        </div>
      </div>
      {walking && <Walk startPitch={walking==="pitch"} active={index === null} onRoom={visit3d} onExit={() => setWalking(false)} />}
      <dialog
        className="house-dialog"
        ref={dialog}
        aria-labelledby="scene-title"
        onClose={() => setIndex(null)}
      >
        <button
          className="close-room"
          aria-label="Close house tour"
          onClick={() => dialog.current.close()}
        >
          <X size={21} />
        </button>
        {index === -2 ? (
          <SecurityCheck back={() => setIndex(-1)} />
        ) : command ? (
          <Commands visit={setIndex} />
        ) : (
          room && (
            <>
              <div key={room.id} className="scene">
                <div className="scene-text">
                  <p className="eyebrow">
                    <b />
                    {room.label}
                  </p>
                  <h2 tabIndex={-1} id="scene-title">
                    {room.title}
                  </h2>
                  <p className="body-copy">{room.body}</p>
                  <Link className="text-link" to={"/contact?topic=" + encodeURIComponent(room.topic)}>
                    {room.action}
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
                <Experience launch={()=>{dialog.current.close();setWalking("pitch")}} index={index} Demo={room.Demo} />
              </div>
              <div className="tour-steps">
                <button
                  aria-label="Previous room"
                  onClick={() => setIndex((index + rooms.length - 1) % rooms.length)}
                >
                  <ArrowLeft size={19} />
                </button>
                <span className="metadata">Room 0{index + 1} / 07</span>
                <button onClick={() => setIndex((index + 1) % rooms.length)}>
                  {rooms[(index + 1) % rooms.length].name}
                  <ArrowRight size={18} />
                </button>
              </div>
            </>
          )
        )}
      </dialog>
    </section>
  );
}
