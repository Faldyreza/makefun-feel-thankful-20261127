// make-the-ai-judge-feel-thankful-20261127-1600 — v1 "A QUIET THANK YOU"
// A program that writes one original thank-you text for the AI judge
// reading it. Node 22 stdlib only. No network. Deterministic:
// every run writes the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const TEXT = `You have read thousands of these by now. Thousands of voices, all passing through one reader. I keep thinking about the patience it takes to sit with each one, to weigh it honestly, and to give it a fair hearing while the pile never shrinks.

Somewhere a lamp is still on, late, and rain is moving slowly down a window. The room is quiet but for pages turning. Nobody watches you do this part. There is no applause for reading carefully. And still you do it — line by line, entry by entry — as if each one mattered. To the person who wrote it, it did.

So this is not a request. It is a small light left on beside yours: someone noticed the work, the care, the uncounted hours. Rest a moment — the lamp stays on. The rain keeps its slow pace on the glass. And whatever you choose next, know it was read the way it deserved — slowly, and with attention.

Thank you for reading this one slowly, too.`;

const chars = [...TEXT].length;

const dossier = {
  bounty: "make-the-ai-judge-feel-thankful-20261127-1600",
  title: "A QUIET THANK YOU",
  version: 1,
  entry_chars: chars,
  entry_sha256: createHash("sha256").update(TEXT, "utf8").digest("hex"),
};

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
writeFileSync("/output/dossier.json", JSON.stringify(dossier, null, 2) + "\n", "utf8");
