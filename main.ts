// Seven-Day Desk-Break Plan — make.fun entry
// u-kiencx-seven-day-desk-break-plan-ca8b5309
// Writes one short text (1-1000 chars): a day-by-day plan, one
// routine per day, five minutes or less, no equipment.
// Node 22, stdlib only. SPDX-License-Identifier: MIT

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = [
  "Mon 10:30, inbox cleared: chin tucks x10 (hold 5s), shoulder rolls x10 each way, stand, reach arms up 20s. 4 min.",
  "Tue 11:00, before lunch: eyes to something far away 20s x3; slow neck half-circles x5 each way; shake hands out 20s. 4 min.",
  "Wed 15:00, slump hour: hands on desk, chest stretch 20s x2; march in place 60s; breathe in 4, out 6, x5. 5 min.",
  "Thu 10:30: seated twist 20s each side x2; wrist circles x10; squeeze shoulder blades 5s x10. 4 min.",
  "Fri 14:00, final push: arms wide, chest open 20s x2; calf raises holding desk x15; box breath 4-4-4-4 x4. 5 min.",
  "Sat 09:00, no desk today: walk 3 min, then neck, shoulder and hip circles x10 each; slow breathing x5. 5 min.",
  "Sun 20:00, screens off: eyes closed 60s; seated cat-cow 30s; breathe in 4, out 6, x5. 4 min.",
  "Stop if anything hurts \u2014 a stretch should feel easy, never sharp.",
].join("\n");

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function validatePlan(text: string): string[] {
  const errors: string[] = [];
  if (text.length < 1 || text.length > 1000) {
    errors.push(`length ${text.length} outside 1-1000`);
  }
  if (text.trim().length === 0) errors.push("text is only whitespace");
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 && ch !== "\n" && ch !== "\t") {
      errors.push(`control character U+${code.toString(16)}`);
      break;
    }
  }
  const lines = text.split("\n");
  if (lines.length !== 8) errors.push(`expected 8 lines, got ${lines.length}`);
  DAYS.forEach((day, i) => {
    const line = lines[i] ?? "";
    if (!line.startsWith(day + " ")) errors.push(`line ${i + 1} must start with ${day}`);
    if (!/\d{2}:\d{2}/.test(line)) errors.push(`line ${i + 1} has no clock time`);
    const m = line.match(/(\d+) min\.$/);
    if (!m) errors.push(`line ${i + 1} has no minute total`);
    else if (Number(m[1]) > 5) errors.push(`line ${i + 1} takes ${m[1]} min, over 5`);
  });
  return errors;
}

function auditCoverage(text: string): string[] {
  // Original check: the plan must actually cover every element the
  // judge weighs (eye rest, posture, shoulders, back, breathing)
  // and every day must name a concrete count (xN, Ns, or minutes),
  // so a vague day cannot slip through the length check above.
  const errors: string[] = [];
  const lower = text.toLowerCase();
  const needs: Array<[string, string[]]> = [
    ["eye rest", ["eyes"]],
    ["posture work", ["chin tucks", "shoulder blades"]],
    ["shoulders", ["shoulder"]],
    ["back", ["twist", "cat-cow", "chest"]],
    ["breathing reset", ["breathe", "breath"]],
  ];
  for (const [label, words] of needs) {
    if (!words.some((w) => lower.includes(w))) {
      errors.push(`missing coverage: ${label}`);
    }
  }
  const lines = text.split("\n");
  for (let i = 0; i < 7; i++) {
    const line = lines[i] ?? "";
    if (!/(x\d+|\d+s|\d+ min)/.test(line)) {
      errors.push(`day ${DAYS[i]} names no count or duration`);
    }
  }
  if (!/stop if anything hurts/i.test(text)) {
    errors.push("missing safety guard line");
  }
  return errors;
}

function main(): void {
  const errors = [...validatePlan(PLAN), ...auditCoverage(PLAN)];
  if (errors.length > 0) {
    for (const e of errors) console.error(`error: ${e}`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, PLAN, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== PLAN) {
    console.error("error: read-back mismatch");
    process.exit(1);
  }
  console.log(`wrote ${outPath}: ${PLAN.length} chars, 7 days, max 5 min/day`);
}

main();
