import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Download, Braces, BrainCircuit, PackageOpen } from "lucide-react";
import { classify } from "./intent";

const topics = ["Automation discussion", "Web application", "Product launch"];
const icons = [BrainCircuit, Braces, PackageOpen];
const keys = ["download", "refund", "license"];
const samples = [
  [
    "My download link expired. Can I get the file again?",
    "Does my license cover commercial use for clients?",
    "I need a refund and a new download link.",
  ],
  [
    "Mein Download-Link ist abgelaufen. Wie bekomme ich die Datei?",
    "Darf ich die Lizenz kommerziell für Kunden nutzen?",
    "Ich brauche eine Erstattung und einen neuen Download-Link.",
  ],
];
export default function Studio({ de = false }) {
  const [tab, setTab] = useState(0);
  const prompts = samples[Number(de)];
  const [message, setMessage] = useState(prompts[0]);
  const { route, words, scores } = classify(message);
  const labels = de ? ["Dateizugriff", "Erstattung", "Lizenz"] : ["File access", "Refund", "Licensing"];
  const modes = de
    ? ["KI-Entwicklung", "Full-Stack", "Digitale Produkte"]
    : ["AI engineering", "Full-stack", "Digital products"];
  const titles = de
    ? ["Wohin gehört diese Anfrage?", "Was erhält das Backend?", "Was fehlt vor dem Start?"]
    : ["Who handles this request?", "What reaches the backend?", "Ready to launch a download?"];
  const notes = de
    ? [
        "Ein kleines Naive-Bayes-Modell sortiert Anfragen anhand von neun Beispielen. Mehrdeutige Nachrichten gehen zur manuellen Prüfung.",
        "Hier siehst du den Entwurf einer API für ein Support-Postfach. Die Vorschau nutzt das Ergebnis des KI-Tests und zeigt, wie wenig Daten für die Zuordnung nötig sind.",
        "Vor dem Verkauf einer digitalen Vorlage prüfe ich, ob Käufer den Inhalt, den Zugriff und die Nutzungsrechte verstehen. Lade meine Checkliste herunter.",
      ]
    : [
        "Try a customer question. A small Naive Bayes classifier trained on nine sample phrases suggests a support queue. Mixed or unfamiliar requests go to a person for review.",
        "This sample API contract connects the classifier to a support dashboard. Change the question in the AI demo and see which fields would reach the backend.",
        "Before launching a template, I check what buyers can preview, how they get the file and what they can do with it. Take a copy of my launch checklist.",
      ];
  const items = de
    ? [
        "Eine Beispielseite auf dem Handy zeigen",
        "Dateiformat und benötigte Software nennen",
        "Download auf einem zweiten Gerät testen",
        "Nutzungsrechte und Rückgabe erklären",
        "Kontakt für Rückfragen angeben",
        "Ein kurzes Video mit einem konkreten Ergebnis planen",
      ]
    : [
        "Show one sample page on a phone",
        "List the file type and required software",
        "Test the download on a second device",
        "Explain usage rights and refund terms",
        "Include a support address",
        "Script a short video showing one outcome",
      ];
  const [done, setDone] = useState([]);
  const result = route < 0 ? (de ? "Manuell prüfen" : "Human review") : labels[route];
  const checklist = items.map((v, i) => (done.includes(i) ? "[x] " : "[ ] ") + v).join("\n");
  return (
    <section id="studio" className="studio" tabIndex={-1} aria-labelledby="studio-heading">
      <div className="container">
        <div className="studio-head">
          <h2 id="studio-heading">{de ? "Im Studio" : "Inside the studio"}</h2>
          <span className="metadata">{de ? "Interaktive Beispiele" : "Interactive examples"}</span>
        </div>
        <div className="modes" role="group" aria-label={de ? "Bereich wählen" : "Choose a discipline"}>
          {modes.map((name, i) => {
            const Icon = icons[i];
            return (
              <button key={name} aria-pressed={i === tab} onClick={() => setTab(i)}>
                <Icon size={20} />
                {name}
              </button>
            );
          })}
        </div>
        <div className="bench">
          <div className="brief">
            <span className="metadata">0{tab + 1} / 03</span>
            <h3>{titles[tab]}</h3>
            <p>{notes[tab]}</p>
            <Link
              className="text-link"
              to={(de ? "/kontakt" : "/contact") + "?topic=" + encodeURIComponent(topics[tab])}
            >
              {
                (de
                  ? ["Über KI sprechen", "Web-App anfragen", "Produktstart planen"]
                  : ["Discuss an AI workflow", "Discuss a web app", "Plan a product launch"])[tab]
              }{" "}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="console-box">
            {tab === 0 ? (
              <>
                <label htmlFor="demo">{de ? "Testanfrage" : "Sample request"}</label>
                <textarea
                  id="demo"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={240}
                  rows={3}
                  autoComplete="off"
                  spellCheck="false"
                />
                <div className="cases">
                  {(de ? ["Zugriff", "Lizenz", "Gemischt"] : ["Access", "License", "Mixed"]).map(
                    (n, i) => (
                      <button key={n} onClick={() => setMessage(prompts[i])}>
                        {n}
                      </button>
                    ),
                  )}
                </div>
                <p role="status" className="suggestion">
                  {de ? "Vorschlag" : "Suggested queue"}
                  <strong>{result}</strong>
                </p>
                {scores.map((s, i) => (
                  <div className="bar" key={i}>
                    <span>{labels[i]}</span>
                    <meter min="0" max="1" value={words.length ? s : 0} aria-label={labels[i]} />
                    <span>{words.length ? Math.round(100 * s) + "%" : "–"}</span>
                  </div>
                ))}
                <small>
                  {de
                    ? "Relative Modellwerte, keine Genauigkeitsangabe. Nur im Browser."
                    : "Relative model scores, not measured accuracy. Runs in your browser."}
                </small>
              </>
            ) : tab === 1 ? (
              <>
                <span className="metadata">POST /support/triage</span>
                <pre>
                  {JSON.stringify(
                    {
                      category: keys[route] ?? null,
                      review_required: true,
                      queue: keys[route] ?? "manual",
                      status: "pending",
                    },
                    null,
                    2,
                  )}
                </pre>
                <small>
                  {de
                    ? "Simulation. Keine Anfrage wird gesendet. Eine Person bestätigt die Zuordnung."
                    : "Simulation only. No request is sent. A person confirms the suggested queue."}
                </small>
                <button className="revisit" onClick={() => setTab(0)}>
                  {de ? "Anfrage ändern" : "Change the sample request"} ↗
                </button>
              </>
            ) : (
              <>
                <div role="status" className="suggestion">
                  {de ? "Checkliste" : "Launch checklist"}
                  <strong>
                    {done.length} / {items.length}
                  </strong>
                </div>
                {items.map((name, i) => (
                  <label className="task" key={i}>
                    <input
                      type="checkbox"
                      checked={done.includes(i)}
                      onChange={(e) =>
                        setDone(e.target.checked ? [...done, i] : done.filter((v) => v !== i))
                      }
                    />
                    {name}
                  </label>
                ))}
                <a
                  className="revisit"
                  download={de ? "Produktstart.txt" : "Product-launch.txt"}
                  href={"data:text/plain;charset=utf-8," + encodeURIComponent(checklist)}
                >
                  <Download size={16} />
                  {de ? "Checkliste speichern" : "Download checklist"}
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
