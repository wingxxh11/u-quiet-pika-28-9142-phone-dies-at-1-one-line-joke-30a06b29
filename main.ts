// Phone Dies at 1%: One-Line Joke Contest — first entry (lane 1816)
// Bounty: u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29
// Task: one funny line about the moment a phone dies at 1%
// battery, judged pairwise head to head.
// Judge (kit RULES.txt, verbatim order):
//   C1 a joke on one line about a phone dying at 1% battery;
//      anything else loses to any such joke.
//   C2 the moment is instantly recognisable: the last percent,
//      the pleading look at the charger, the hurried goodbye
//      text, the panic.
//   C3 the turn or reveal is unexpected, so the laugh arrives
//      from a direction the reader did not see coming.
//   C4 warm and self-recognising rather than mocking a
//      person; the reader laughs with the moment.
//   C5 tight wording, no padding before the punchline, lands
//      in one breath.
// Gate: /output/entry.txt UTF-8, 1-140 characters, not
// whitespace-only. Exact ties break to the smaller text.
// Gate tool: tools/micro_preference_gate.md (lexicographic
// C1..C5, Exp-053 decisive rules). Field board is hidden
// (blind rounds, judged=0), so the gate ran on brief criteria
// against a saturated-family baseline (bargaining with the
// charger, hurried goodbye text, time dilation) built from
// the families the brief itself names.
//
// Cycle 1: draft of the shield-from-the-reply family. The
// mechanism: the honest text is sent only because the dying
// phone will cut off the reply. Draft spells out the
// backstory ("I have been drafting for weeks", 128 chars),
// which spends breath before the punch and tells the reader
// what "finally" already implies (gate C5 was 2).
// Cycle 2: cut the drafting clause; "finally" alone carries
// the weeks of avoidance, and the line drops to 116 chars.
// A kept tail ("I've been avoiding") still restates what
// "finally" says, so it goes in cycle 3.
// Cycle 3 (this commit, final): drop "I've been avoiding"
// — "finally" already says it, and every word before the
// punch must earn its place (C5). Keep the causal "because"
// so the death reads as the sender's protection, and end on
// "reply" so the avoided thing is the last word heard.
// Final: 97 chars, one line, one breath. Gate sheet (lane
// GATE.md): HONEST [3,3,3,3,3] vs DETOX [3,2,3,3,3], MAPS
// [3,3,2,3,2], SOUP [3,2,2,3,2], TRIAGE [3,3,2,3,2],
// saturated baseline [3,3,1,2,2]. Tournament 5-0 zero
// losses, first difference at C2/C3 in every pairing,
// C3 margin +2 over the baseline — decisive under Exp-053
// clauses (a) mechanism-family change with crowding
// evidence and (c) tournament margin. At 97 bytes the line
// also sits on the right side of the exact-tie break
// (smaller text wins). Deterministic across two runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 1%, I finally send the honest text, because my phone will die before I have to read the reply.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error("entry violates the 1-140 char one-line joke gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
