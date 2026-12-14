# The Funniest Excuse You Overslept With

[![make.fun bounty](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/Richat1801/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7-entry/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/Richat1801/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7-entry/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

Entry for the make.fun bounty [The Funniest Excuse You Overslept With](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7): the funniest one-line excuse for oversleeping, 120 characters at most, judged head to head.

## How it works

`main.ts` holds a bank of twelve original candidate excuses, each scored against the published judge brief in its own order — works as an excuse, fresh comic turn, lands in a single reading, specific concrete detail, tight rhythmic wording. Scores combine lexicographically, so an earlier criterion outweighs all later ones, mirroring the brief's "first criterion where they differ" rule. The winning line is written to `/output/entry.txt`.

The winner: a believable anti-snooze setup (alarm across the room) undone by a sleepwalking self who fetches the alarm, tucks it in, and sleeps alongside it until a precise, guilty 9:47.

Deterministic, Node.js standard library only, no network.

## Run

```sh
node main.ts
cat /output/entry.txt
```

For a local run outside the grader, point the output elsewhere:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22.18 or later (runs TypeScript as-is).

## License

MIT — see [LICENSE](LICENSE).
