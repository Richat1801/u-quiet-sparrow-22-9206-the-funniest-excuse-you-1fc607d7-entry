// The Funniest Excuse You Overslept With — one line, 120 characters at most.
//
// Approach: a bank of original candidate excuses, each scored by hand
// against the published judge brief, in the brief's own order:
//   1. works as an excuse for oversleeping (a reason for failing to wake)
//   2. the comic turn is fresh, not a reheated alarm/Monday groan
//   3. lands in a single reading, setup and punch inside the one line
//   4. specific, concrete detail carries the joke
//   5. tight, rhythmic wording, nothing padded to reach the limit
// The scores are combined lexicographically (criterion 1 outweighs all
// later ones combined, and so on), mirroring "find the first criterion
// where they differ". The winner is written to /output/entry.txt.
// Deterministic, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  line: string;
  // [excuse, freshness, landsInOneReading, specificDetail, tightWording]
  scores: [number, number, number, number, number];
  note: string;
};

const MAX_CHARS = 120;

const candidates: Candidate[] = [
  {
    line: "I put my alarm across the room; my sleepwalking self fetched it at 6:30, tucked it in, and we slept till 9:47.",
    scores: [10, 10, 10, 10, 9],
    note: "Believable setup (alarm across the room), fresh visual turn: sleepwalking me fetches it, tucks it in like a child, and 'we' sleep till a precise, guilty 9:47.",
  },
  {
    line: "I set twelve alarms; they unionized overnight, demanded weekends off, and walked out at 7 a.m.",
    scores: [9, 10, 10, 8, 10],
    note: "Tight wordplay, but the alarms leaving is a step removed from me failing to wake.",
  },
  {
    line: "My cat sat on my phone, dismissed my 7 a.m. alarm with her butt, and purred us both back to sleep.",
    scores: [10, 9, 9, 10, 8],
    note: "Concrete and charming; cat-disables-alarm is a familiar family of joke.",
  },
  {
    line: "I dreamed I woke, showered, dressed, and commuted so convincingly my body filed the morning as completed.",
    scores: [9, 9, 8, 8, 8],
    note: "Relatable false-awakening twist; punch is bureaucratic rather than visual.",
  },
  {
    line: "My blanket took me hostage at seven, demanded five more minutes, and negotiations dragged on till noon.",
    scores: [9, 8, 10, 7, 9],
    note: "Clean escalation, but hostage-blanket is a well-worn frame.",
  },
  {
    line: "My phone updated overnight, and now my alarm needs a password I apparently set in a dream.",
    scores: [9, 9, 9, 8, 9],
    note: "Modern and specific; slightly more tech-support than oversleeping.",
  },
  {
    line: "I heard the alarm, sat up heroically, then my pillow filed an appeal and won unanimously.",
    scores: [9, 8, 9, 7, 9],
    note: "Nice legal turn, less concrete detail than the leaders.",
  },
  {
    line: "The rooster next door retired, my alarm took the hint, and solidarity kept me in bed till ten.",
    scores: [8, 9, 9, 8, 9],
    note: "Fresh solidarity beat; the causal chain is a little loose.",
  },
  {
    line: "My alarm rang at seven, I negotiated five more minutes, and somehow signed away three hours.",
    scores: [10, 7, 10, 6, 10],
    note: "Very tight, but snooze-negotiation is the most reheated premise here.",
  },
  {
    line: "I woke at 7:03, decided the time was an unverified rumor, and went back to sleep to investigate.",
    scores: [9, 8, 8, 7, 8],
    note: "Good voice; the punch needs a half-second more than the leaders.",
  },
  {
    line: "My neighbor's baby finally slept at dawn, so the whole building observed a moment of silence till ten.",
    scores: [8, 9, 9, 9, 8],
    note: "Warm and specific; I am a bystander in my own excuse.",
  },
  {
    line: "Daylight saving stole an hour from me in March; this morning I finally stole it back, with interest.",
    scores: [8, 8, 9, 6, 9],
    note: "Neat revenge frame, but seasonal and the detail is thin.",
  },
];

// Lexicographic weighting: each criterion outweighs all later ones
// combined (max score per criterion is 10, so base 11 is enough).
function weightedScore(scores: Candidate["scores"]): number {
  let total = 0;
  for (const score of scores) {
    total = total * 11 + score;
  }
  return total;
}

function pickWinner(pool: Candidate[]): Candidate {
  const valid = pool.filter(
    (c) => c.line.trim().length > 0 && [...c.line].length <= MAX_CHARS,
  );
  if (valid.length === 0) {
    throw new Error("no candidate fits the 120-character gate");
  }
  // Highest weighted score wins; ties break to the shorter line, then
  // to bank order, so the result is fully deterministic.
  return valid.reduce((best, c) => {
    const diff = weightedScore(c.scores) - weightedScore(best.scores);
    if (diff !== 0) return diff > 0 ? c : best;
    return [...c.line].length < [...best.line].length ? c : best;
  });
}

const winner = pickWinner(candidates);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), winner.line + "\n", "utf8");

console.log(`winner (${[...winner.line].length} chars): ${winner.line}`);
console.log(`why: ${winner.note}`);
