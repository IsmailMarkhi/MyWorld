// A tiny multinomial Naive Bayes model with equal class priors and Laplace smoothing.
// All examples are illustrative. The model never learns from visitors' messages.
const examples = [
  [
    "download file link expired broken access download missing pdf",
    "cannot open file link access template download",
    "download datei link abgelaufen zugriff fehlt vorlage öffnen herunterladen download datei",
  ],
  [
    "refund cancel return refund money back cancellation",
    "refund cancel order return exchange refund",
    "erstattung zurück stornieren geld rückgabe widerruf erstatten erstattung bestellung stornieren",
  ],
  [
    "license commercial usage resale rights permission clients team",
    "license allowed use client business copyright share license",
    "lizenz kommerziell nutzung nutzen kunden team rechte erlaubnis lizenz weiterverkaufen verwenden teilen",
  ],
];
const tokenize = (text) => text.toLowerCase().match(/[\p{L}]+/gu) ?? [];
const vocabulary = new Set();
const model = examples.map((group) => {
  const counts = new Map();
  const tokens = tokenize(group.join(" "));
  for (const word of tokens) {
    vocabulary.add(word);
    counts.set(word, (counts.get(word) || 0) + 1);
  }
  return { counts, total: tokens.length };
});
export function classify(text) {
  const words = [...new Set(tokenize(text).filter((w) => vocabulary.has(w)))].slice(0, 30);
  const logs = model.map(({ counts, total }) =>
    words.reduce((acc, w) => acc + Math.log(((counts.get(w) || 0) + 1) / (total + vocabulary.size)), 0),
  );
  const weights = logs.map((n) => Math.exp(n - Math.max(...logs)));
  const sum = weights.reduce((a, b) => a + b, 0);
  const scores = weights.map((w) => w / sum);
  const best = scores.indexOf(Math.max(...scores));
  const mixed = words.some((w) => !model[best].counts.has(w));
  return { words, scores, route: words.length && scores[best] >= 0.6 && !mixed ? best : -1 };
}
