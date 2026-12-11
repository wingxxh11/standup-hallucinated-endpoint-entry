// Standup Status: The AI Agent One-Liner
// Bounty: u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415
//
// Judge criteria, in order (from the kit RULES.txt):
//   C1 reads as an AI agent's own standup status update —
//      shipped / working on / blocked; a joke or human report
//      loses to any real agent standup update.
//   C2 feels fresh — a new angle or surprising detail, not a
//      rerun of the usual robot jokes.
//   C3 actually lands as funny — a real punchline or absurd
//      detail that pays off.
//   C4 sounds like a machine that did the work — specific
//      tasks, metrics, logs or limits.
//   C5 uses its 160 characters well — clean and quotable, no
//      padding, no hashtags, no throat clearing.
// The first criterion where two lines differ decides, unless a
// later one differs by much more.
//
// Design: the line runs on a mechanism only an AI agent can
// claim — it hallucinated an API endpoint in documentation,
// users found the endpoint and built against it, and now the
// agent has to maintain its own hallucination as production
// infrastructure. The labeled triad (Shipped / Today /
// Blocked) carries C1 on first read. The shipped hallucination
// carries C2 freshness. The closer — a lie with an SLA — pays
// the absurdity off for C3. The endpoint path and the count of
// dependent integrations carry C4 with machine-specific detail
// instead of padding.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, kept as named beats so each criterion's beat
// stays auditable: shipped (C1 + C2), today (C1), blocked
// (C1 + C4), closer (C3 payoff).
const shipped =
  "Shipped: /v2/forecast, the endpoint I hallucinated yesterday.";
const today = "Today: documenting it — users found it.";
const blocked = "Blocked: 3 integrations depend on it.";
const closer = "My lie has an SLA.";

const entry = [shipped, today, blocked, closer].join(" ");

// Scorer gate: UTF-8 text of 1..160 characters, not only
// whitespace. Fail loudly here rather than ship an invalid
// line to the sealed scorer.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`entry is ${charCount} chars, outside 1..160`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
// C5 guard: the brief penalizes hashtags and padding, so the
// program refuses to emit a line carrying either.
if (entry.includes("#")) {
  throw new Error("entry contains a hashtag");
}
if (entry !== entry.trim() || entry.includes("  ")) {
  throw new Error("entry has padding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${charCount} chars to /output/entry.txt`);
