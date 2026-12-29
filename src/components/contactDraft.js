export const ADDRESS = "ismailmarkhi17@gmail.com";
export const topics = ["Job opportunity", "Internship", "Freelance inquiry", "Automation discussion", "Football collaboration"];

export function validate(fields, allowed) {
  const errors = {};
  if (!fields.name.trim()) errors.name = "Enter your name.";
  const email = fields.email.trim();
  if (!email) errors.email = "Enter your email address.";
  else if (
    !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(email) ||
    email.length > 254
  )
    errors.email = "Use an email like name@company.com.";
  if (!allowed.includes(fields.topic)) errors.topic = "Choose a topic.";
  if (!fields.message.trim())
    errors.message = "Tell me about the role or service you need.";
  return errors;
}

export function formatDraft({ name, email, message, topic }) {
  return [
    "Hi Ismail,",
    "",
    "Re: " + topic,
    "",
    message.trim(),
    "",
    name.trim(),
    email.trim(),
  ].join("\n");
}

// Keep the writer's name, address and message out of webmail URLs and browser history.
export function composeLinks(topic) {
  const query = `to=${encodeURIComponent(ADDRESS)}&subject=${encodeURIComponent(topic || "Portfolio inquiry")}`;
  return {
    Gmail: "https://mail.google.com/mail/?view=cm&fs=1&" + query,
    Outlook: "https://outlook.office.com/mail/deeplink/compose?" + query,
  };
}

export function mailto(topic, body) {
  if (body.length > 1900) return null;
  const url =
    "mailto:" +
    ADDRESS +
    "?subject=" +
    encodeURIComponent(topic) +
    "&body=" +
    encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
  // Some protocol handlers silently truncate long or heavily encoded drafts.
  return url.length <= 1900 ? url : null;
}
