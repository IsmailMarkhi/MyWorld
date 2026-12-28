import test from "node:test";
import assert from "node:assert/strict";
import {
  ADDRESS,
  topics,
  validate,
  formatDraft,
  composeLinks,
  mailto,
} from "../src/components/contactDraft.js";
const data = {
  name: "  Sam García ",
  email: "sam+qa@example.org",
  topic: "Job opportunity",
  message: "  Hello & أهلاً\nA+B? #1 <tag> %\nMore information  ",
};
test("rejects blanks, unsupported topics and invalid reply addresses", () => {
  assert.deepEqual(validate(data, topics), {});
  assert.deepEqual(
    Object.keys(
      validate({ name: " ", email: " ", topic: "?", message: "\n " }, topics),
    ),
    ["name", "email", "topic", "message"],
  );
  for (const email of [
    "a@@b.co",
    "a@b",
    "a@.net",
    "a@b..com",
    "a b@c.org",
    "sam@example.com\r\nBCC:user@example.org",
  ]) {
    assert.ok(validate({ ...data, email }, topics).email);
  }
});
test("retains Unicode, symbols and paragraph breaks as plain text", () => {
  assert.equal(
    formatDraft(data),
    "Hi Ismail,\n\nRe: Job opportunity\n\nHello & أهلاً\nA+B? #1 <tag> %\nMore information\n\nSam García\nsam+qa@example.org",
  );
});
test("webmail links contain only public recipient, topic, and compose controls", () => {
  const links = composeLinks(data.topic);
  assert.equal(new URL(links.Gmail).hostname, "mail.google.com");
  assert.equal(new URL(links.Outlook).hostname, "outlook.office.com");
  for (const href of Object.values(links)) {
    const url = new URL(href);
    assert.equal(url.protocol, "https:");
    assert.equal(url.searchParams.get("to"), ADDRESS);
    assert.equal(url.searchParams.get("subject"), data.topic);
    assert.ok(
      [...url.searchParams.keys()].every((k) =>
        ["to", "subject", "fs", "view"].includes(k),
      ),
    );
  }
});
test("native draft encodes body safely and uses CRLF", () => {
  const body = formatDraft(data) + "&bcc=extra@example.org";
  const url = new URL(mailto(data.topic, body));
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, ADDRESS);
  assert.equal(url.searchParams.get("subject"), data.topic);
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.equal(url.searchParams.get("body"), body.replaceAll("\n", "\r\n"));
});
test("long or heavily encoded messages are never silently shortened", () => {
  assert.equal(mailto(data.topic, "x".repeat(2000)), null);
  assert.equal(mailto(data.topic, "🚀".repeat(200)), null);
});
