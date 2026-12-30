import { test } from "node:test";
import assert from "node:assert/strict";
import { classify } from "../src/components/intent.js";
test("support examples work in English and German", () => {
  for (const [i, text] of ["Download link expired", "Erstattung", "Commercial license"].entries()) {
    const result = classify(text);
    assert.equal(result.route, i);
    assert.ok(Math.abs(result.scores.reduce((a, b) => a + b) - 1) < 1e-7);
  }
});
test("unknown or mixed intents always require review", () => {
  for (const text of ["", "hi", "refund download", "Lizenz und Erstattung", "<script>"])
    assert.equal(classify(text).route, -1);
});
