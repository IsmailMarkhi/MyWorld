import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
} from "lucide-react";
import {
  ADDRESS,
  composeLinks,
  formatDraft,
  mailto,
  topics,
  validate,
} from "./contactDraft";

const subscribe = () => () => {};
const client = () => true;
const server = () => false;
const fieldIds = ["name", "email", "topic", "message"];

function useCopy() {
  const [feedback, setFeedback] = useState({});
  const revision = useRef(0);
  const reset = () => {
    revision.current++;
    setFeedback({});
  };
  const copy = async (value, success) => {
    const request = ++revision.current;
    try {
      await navigator.clipboard.writeText(value);
      if (request === revision.current)
        setFeedback({ copied: true, status: success });
    } catch {
      if (request === revision.current) {
        setFeedback({
          manual: value,
          status: "Select Copy on your device, or press Ctrl+C or ⌘C.",
        });
      }
    }
  };
  return { feedback, copy, reset, setFeedback };
}

function CopyFeedback({ feedback, label }) {
  const area = useRef(null);
  useEffect(() => {
    if (feedback.manual) {
      area.current.focus();
      area.current.select();
    }
  }, [feedback]);
  return (
    <>
      <p className="copy-status" role="status" aria-atomic="true">
        {feedback.status}
      </p>
      {feedback.manual && (
        <textarea
          ref={area}
          readOnly
          aria-label={label}
          rows={feedback.manual === ADDRESS ? 2 : 6}
          value={feedback.manual}
          onClick={(e) => e.currentTarget.select()}
        />
      )}
    </>
  );
}

function Details({ linkedIn, ready }) {
  const { copy, feedback } = useCopy();
  return (
    <div className="contact-details">
      <p className="intro-location">
        <span aria-hidden="true" /> Available for work · Morocco / Remote
      </p>
      <h1>
        Let’s talk<span>.</span>
      </h1>
      <p className="contact-lead">
        Hiring a developer, launching a product or planning a collaboration? Tell me what you have in mind.
      </p>
      <div className="address-row">
        <a href={"mailto:" + ADDRESS}>
          <Mail size={18} />
          <span>{ADDRESS}</span>
        </a>
        <button
          type="button"
          disabled={!ready}
          aria-label="Copy email address"
          title="Copy email address"
          onClick={() => copy(ADDRESS, "Email address copied.")}
        >
          {feedback.copied ? <Check size={18} /> : <Copy size={18} />}
        </button>
      </div>
      <CopyFeedback feedback={feedback} label="Email address to copy" />
      <div className="profile-links">
        <a href={linkedIn} target="_blank" rel="noopener noreferrer">
          <Linkedin size={15} /> LinkedIn
        </a>
      </div>
      <div className="airmail" aria-hidden="true">
        <svg viewBox="0 0 380 150" fill="none">
          <path
            d="M0 104 C72 159 175 53 123 52 C75 52 128 171 251 69"
            stroke="#a58677"
            strokeWidth="1.5"
            strokeDasharray="5 6"
          />
          <g className="plane">
            <path d="M208 57 356 9 260 72Z" fill="#ff8449" />
            <path d="M260 72 356 9 267 109Z" fill="#6d2107" />
            <path d="M267 109 275 79 356 9Z" fill="#ffb18c" />
            <path d="M275 79 356 9 319 104Z" fill="#f04b0c" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function Contact({ linkedIn, services }) {
  const { search } = useLocation();
  const ready = useSyncExternalStore(subscribe, client, server);
  const choices = [...topics, ...services, "Collaboration", "Other"];
  const query = ready ? new URLSearchParams(search).get("topic") : null;
  const [selection, setSelection] = useState(null);
  const topic = selection ?? (choices.includes(query) ? query : "");
  const [errors, setErrors] = useState({});
  const [focusError, setFocusError] = useState(null);
  const { copy, feedback, reset, setFeedback } = useCopy();
  const hiring = topic === "Job opportunity" || topic === "Internship";

  useEffect(() => {
    if (focusError) document.getElementById(focusError.id)?.focus();
  }, [focusError]);

  function field(id) {
    return {
      id,
      disabled: !ready,
      required: true,
      "aria-invalid": !!errors[id],
      "aria-describedby":
        [id === "message" && "message-help", errors[id] && id + "-error"]
          .filter(Boolean)
          .join(" ") || undefined,
    };
  }
  function error(id) {
    return (
      errors[id] && (
        <span className="field-error" id={id + "-error"}>
          {errors[id]}
        </span>
      )
    );
  }
  function change(event) {
    const { id } = event.target;
    if (errors[id]) setErrors({ ...errors, [id]: undefined });
    reset();
  }
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(
      fieldIds.map((id) => [id, form.elements.namedItem(id).value]),
    );
    const issues = validate(values, choices);
    if (form.elements.namedItem("email").validity.typeMismatch)
      issues.email = "Use an email like name@company.com.";
    setErrors(issues);
    reset();
    const first = fieldIds.find((id) => issues[id]);
    if (first) {
      setFocusError({ id: first });
      return;
    }
    const body = formatDraft(values);
    if (event.nativeEvent.submitter?.value === "mail") {
      const uri = mailto(values.topic, body);
      if (!uri) {
        setFeedback({
          status:
            "This draft is too long for an email link. Copy the message and paste it into your email instead.",
        });
        return;
      }
      setFeedback({
        status:
          "Send the draft in your email app. If it didn’t open, copy the message and use webmail.",
      });
      window.location.href = uri;
    } else {
      copy(
        body,
        "Message copied. Paste it into your email, then send it there.",
      );
    }
  }

  return (
    <main id="main-content" tabIndex={-1} className="page">
      <section className="container contact-layout">
        <Details linkedIn={linkedIn} ready={ready} />
        <form
          onSubmit={submit}
          onChange={change}
          className="contact-form"
          noValidate
          aria-labelledby="contact-heading"
        >
          <h2 id="contact-heading">Write a message</h2>
          <p className="form-note">
            All fields are required. This site doesn’t send or save your
            message.
          </p>
          <div className="form-pair">
            <div>
              <label htmlFor="name">Your name</label>
              <input
                {...field("name")}
                autoComplete="name"
                enterKeyHint="next"
                maxLength={100}
              />
              {error("name")}
            </div>
            <div>
              <label htmlFor="email">Your email</label>
              <input
                {...field("email")}
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                maxLength={254}
              />
              {error("email")}
            </div>
          </div>
          <div>
            <label htmlFor="topic">Topic</label>
            <select
              {...field("topic")}
              value={topic}
              onChange={(e) => setSelection(e.target.value)}
            >
              <option value="">Choose a topic</option>
              {choices.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            {error("topic")}
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <p id="message-help">
              {hiring
                ? "Include the role, team, location and next steps."
                : topic === "Product launch" ? "What are you selling, who is it for and when do you plan to launch?"
                : topic === "Content and marketing" ? "What should a viewer learn or do after watching?"
                : topic === "Football collaboration" ? "Tell me about the team, location or video idea."
                : topic === "Automation discussion" ? "Which manual step takes the most time? Please leave out private data."
                : "What do you need, and when would you like to start?"}
            </p>
            <textarea
              {...field("message")}
              rows={5}
              dir="auto"
              autoComplete="off"
            />
            {error("message")}
          </div>
          <div>
            <div className="draft-actions">
              <button
                disabled={!ready}
                type="submit"
                value="copy"
                className="primary-button"
              >
                {feedback.copied ? <Check size={17} /> : <Copy size={17} />}{" "}
                Copy message
              </button>
              <button
                disabled={!ready}
                type="submit"
                value="mail"
                className="mail-button"
              >
                <Mail size={17} /> Open email app
              </button>
            </div>
            <CopyFeedback feedback={feedback} label="Message to copy" />
          </div>
          <div className="webmail">
            <p>Copy your message, then paste it into webmail.</p>
            {Object.entries(composeLinks(topic)).map(([name, url]) => (
              <a
                href={url}
                key={name}
                target="_blank"
                rel="noopener noreferrer"
                className="plain-link"
              >
                {name} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
          <noscript>
            Enable JavaScript to prepare a draft, or email me directly using the
            address above.
          </noscript>
        </form>
      </section>
    </main>
  );
}
