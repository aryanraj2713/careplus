import { test } from "node:test";
import assert from "node:assert/strict";
import { check, fields, choices } from "../lib/check.ts";
test("rejects incomplete or unexpected input", () => {
  for (const value of [
    null,
    {},
    [],
    ["Yes"],
    Array(6).fill("Yes"),
    Array(5).fill("Invalid"),
  ])
    assert.equal(check(value), null);
});
test("all 243 answer combinations separate missing and uncertain items", () => {
  for (let n = 0; n < 243; n++) {
    const values = fields.map((_, i) => choices[Math.floor(n / 3 ** i) % 3]);
    const result = check(values);
    fields.forEach(([label, , phrase], i) => {
      assert.equal(result.missing.includes(label), values[i] === "No");
      assert.equal(result.uncertain.includes(label), values[i] === "Unsure");
      assert.equal(result.draft.includes(phrase), values[i] === "No");
    });
    assert.equal(Boolean(result.draft), values.includes("No"));
  }
});
