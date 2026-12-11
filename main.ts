// Phone Dies at 1%: One-Line Joke Contest — TRAFFIC challenger (lane 0316)
// Bounty: u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29
// Task: one funny line about the moment a phone dies at 1%
// battery, judged pairwise head to head. Single blind round:
// the final at 2026-12-12T22:05:00Z is the only judging, so
// this challenger ships only on a decisive gate win — see
// the lane GATE-sheet.md and duel results.
// Judge (kit RULES.txt, verbatim order):
//   C1 a joke on one line about a phone dying at 1% battery.
//   C2 the moment is instantly recognisable: the last percent,
//      the pleading look at the charger, the hurried goodbye
//      text, the panic.
//   C3 the turn or reveal is unexpected.
//   C4 warm and self-recognising rather than mocking a person.
//   C5 tight wording, lands in one breath.
// Gate: /output/entry.txt UTF-8, 1-140 characters, not
// whitespace-only. Exact ties break to the smaller text.
//
// Mechanism family: the frozen location-share. The counted
// incumbent (P12, "last words ... black screen") ends its
// consequence at the speaker's own face. This line moves
// the consequence into other people's heads: the share
// freezes mid-journey and the last pin becomes a false
// home address. The traffic-light second scene is a
// visual beat an aftermath-reflection line cannot produce.
//
// Cycle 1: draft explains the mechanism ("...so my last
// known location stays at that intersection and everyone
// thinks I stopped there for good", 124 chars). The
// explanation pads before the punch (gate C5 was 2) and
// "intersection" is less visual than the light itself.
// Cycle 2: replace the explanation with the belief
// ("my family now believes I live at that traffic
// light", 91 chars). "live at" does the frozen-pin work
// in two words and the punch lands last.
// Cycle 3: re-read cold against C2. "dies mid-share"
// stages the in-moment panic in three words; no app
// name needed. Keep "now" — the belief is present-
// tense, which is the joke's sting.
// Cycle 4 (this commit, final): tested "thinks I live"
// (85 chars) against "believes I live" (87 chars) cold.
// "Thinks" reads as a passing guess; "believes" is a
// settled false conviction, which is the laugh. Kept
// "believes" — the 2-char tie-break cost is worth the
// stronger verb. Gate: TRAFFIC swept the incumbent
// 64/64 pooled (CAP-44, both judges, LB 0.943) and won
// the sibling round-robin 2-0 (lane LANE-REPORT.md).
// Deterministic across two runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 1%, my phone dies mid-share, so my family now believes I live at that traffic light.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error("entry violates the 1-140 char one-line joke gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
