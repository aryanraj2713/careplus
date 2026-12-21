import { chromium } from "playwright";
import assert from "node:assert/strict";
const url = process.env.TEST_URL || "http://localhost:3099";
const fixtures = [
  [
    "Maple Daycare Center",
    "Child: Sam Lee",
    "Service: Daycare tuition",
    "Dates of care: Nov 2-6, 2026",
    "Amount charged: $320.00",
    "Payment date: Nov 9, 2026",
  ],
  [
    "Provider: Green Tree",
    "Student: Alice Carter",
    "Child care services",
    "Service dates: 04/06/26 - 04/10/26",
    "Total charges: $410.75",
  ],
  [
    "Sunny Preschool",
    null,
    "Daycare tuition",
    null,
    null,
    "Parent: Eva May",
    "Payment date: 09/01/26",
    "Amount paid: $300.00",
  ],
  [
    "Provider: Tiny Tots",
    "Child name: Lucas Brown",
    null,
    null,
    null,
    "Due date: 12/12/26",
    "Balance: $215.00",
  ],
  [
    "Little Stars Learning Center",
    "Dependent: Lily Reed",
    "Service: Child care",
    "Week of May 4, 2026",
    "Charge for care: $285.50",
  ],
  [
    null,
    null,
    null,
    null,
    null,
    "Payment confirmation",
    "Payer: Mia Chen",
    "Paid on: 10/11/26",
    "Total paid: $140.00",
  ],
];
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage();
  p.on("pageerror", console.error);
  const unexpected = [];
  p.on("request", (req) => {
    if (
      req.url() === url + "/api/check" &&
      req.postData() === JSON.stringify(Array(5).fill("Yes"))
    )
      return;
    if (new URL(req.url()).origin !== url || req.method() !== "GET")
      unexpected.push(req.url());
  });
  await p.goto(url, { waitUntil: "networkidle" });
  for (const degraded of [false, true, "low resolution"]) {
    let lines = 0,
      exact = 0,
      found = 0,
      expected = 0,
      falsePositive = 0,
      absent = 0;
    await p.setViewportSize({ width: degraded ? 375 : 1200, height: 850 });
    for (const fixture of fixtures) {
      const data = await p.evaluate(
        ({ fixture, degraded }) => {
          const canvas = document.createElement("canvas");
          const low = degraded === "low resolution";
          canvas.width = low ? 275 : 1100;
          canvas.height = low ? 150 : 600;
          const c = canvas.getContext("2d");
          c.fillStyle = "white";
          c.fillRect(0, 0, 1100, 600);
          if (low) c.scale(0.25, 0.25);
          if (degraded) {
            c.filter = "blur(2px)";
            c.translate(30, 0);
            c.rotate(0.055);
          }
          c.fillStyle = degraded ? "#888" : "#111";
          c.font = "40px Arial";
          fixture
            .filter(Boolean)
            .forEach((line, i) => c.fillText(line, 50, 80 + 80 * i));
          return canvas
            .toDataURL("image/jpeg", degraded ? 0.35 : 0.96)
            .split(",")[1];
        },
        { fixture, degraded },
      );
      await p.locator('input[type="file"]').setInputFiles({
        name: "test.jpg",
        mimeType: "image/jpeg",
        buffer: Buffer.from(data, "base64"),
      });
      await p
        .locator("pre,p[role=alert]")
        .first()
        .waitFor({ state: "attached", timeout: 15000 });
      const read = await p.locator("pre").allTextContents();
      const actual = read
        .join("")
        .split("\n")
        .map((l) => l.trim());
      const answers = await p
        .getByRole("radiogroup")
        .evaluateAll((groups) =>
          groups.map((el) => !!el.querySelector("[aria-checked=true]")),
        );
      for (const line of fixture.filter(Boolean)) {
        lines++;
        if (actual.includes(line)) exact++;
      }
      for (let i = 0; i < 5; i++) {
        if (fixture[i]) {
          expected++;
          if (answers[i]) found++;
        } else {
          absent++;
          if (answers[i]) falsePositive++;
        }
      }
      if (!read.length)
        console.log(await p.locator("[role=alert]").allTextContents());
      else {
        if (!degraded && fixture === fixtures[0]) {
          await p.getByText("AI-based OCR can misread").waitFor();
          await p.getByRole("button", { name: "Review results" }).click();
          await p
            .getByText("Confirm that you compared", { exact: false })
            .waitFor();
          await p.getByRole("checkbox").check();
          await p.getByRole("button", { name: "Review results" }).click();
          await p.getByText("All five receipt details are present").waitFor();
          await p.getByRole("button", { name: "Edit answers" }).click();
        }
        await p.getByRole("button", { name: "Start over" }).click();
      }
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    console.log({
      degraded,
      exact,
      lines,
      found,
      expected,
      falsePositive,
      absent,
    });
    assert.equal(falsePositive, 0);
    if (!degraded) assert(found >= 15);
  }
  assert.deepEqual(unexpected, []);
} finally {
  await b.close();
}
