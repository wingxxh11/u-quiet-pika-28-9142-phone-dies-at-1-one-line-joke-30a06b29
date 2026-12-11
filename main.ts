import { writeFileSync } from "node:fs";

// One-line joke about a phone dying at 1% battery.
// The turn: the phone's last words are the reader's own face.
const line =
  "At 1%, I learn my phone's last words: it goes dark and shows me my own face in the black screen.";

if (line.length < 1 || line.length > 140) {
  throw new Error("entry line outside the 1-140 character gate");
}

writeFileSync("/output/entry.txt", line + "\n");
