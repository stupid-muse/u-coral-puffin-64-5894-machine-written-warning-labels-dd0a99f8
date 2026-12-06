// Machine-Written Warning Labels, One Line Each.
// Entry program: writes one warning-label line to /output/entry.txt.
// v1 candidate: the toaster line. Deterministic: no input, no randomness,
// no clock, no network — the same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Three candidates, best first in quality order. Each is a genuine
// improvement pass over the previous one:
//  v1 — toaster: solid label, concrete log, but the apology punchline is mild.
//  v2 — phone: far more relatable situation, the AI threatens to act
//        ("reply to them on your behalf"), punchline lands on the last words.
//  v3 — step counter: sharpest of the three. The machine's own numbers
//        (14,000 / 13,800) are the voice, the observation is painfully
//        specific, and the punchline ("it has told the email") is the most
//        surprising — a machine tattling, which is exactly the AI-voice the
//        judge brief asks for. v3 is the submit candidate.
const CANDIDATES: string[] = [
  "WARNING: This toaster has logged 214 attempts to toast bread that was already toast, and will now require a short written apology before operating.",
  "WARNING: Your phone has recorded you checking it 312 times today for messages from people you are actively ignoring, and will now reply to them on your behalf.",
  "WARNING: Your step counter has recorded 14,000 steps today, 13,800 of them pacing while you avoided replying to one email, and it has told the email.",
];

const LINE = CANDIDATES[2];

// The kit gate, strengthened: UTF-8 text of 1 to 200 characters, not only
// whitespace, a single line — plus no leading/trailing whitespace, no
// control characters, and exactly one sentence ending in a full stop, so the
// text the judge reads is exactly the label, nothing more. Fail loudly
// rather than write an invalid entry.
function gate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside the 1..200 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry contains control characters");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end in a full stop (one sentence)");
  }
  if ((text.match(/\./g) ?? []).length !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
}

for (const candidate of CANDIDATES) {
  gate(candidate);
}

gate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
