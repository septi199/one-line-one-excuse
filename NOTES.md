# Notes — One Line, One Excuse

## Entry

> Our final boss escaped the game, unionized the NPCs, and is now holding the ending hostage until we meet his overtime demands.

- 126 characters, exactly one sentence, one line, no trailing newline.
- Written by `main.ts`, which is deterministic: no network, no randomness,
  no dates. It writes the entry to
  `(process.env.MAKEFUN_OUTPUT_DIR || "/output") + "/entry.txt"`.

## Why this line

The judge wants a funny, believable excuse that lands in a single breath,
specific and pushed one absurd step further, and fresh (no stock "more
polish / more bugs" reason). This line does all three:

- **Specific in-world detail:** the final boss, the NPCs, the ending itself.
- **One absurd step further:** the boss does not just escape — he unionizes
  the cast and takes the ending hostage over overtime pay.
- **Studio voice quietly falling apart:** it reads like a real delay
  statement that slipped into admitting the game has gone on strike.

## Verification

- `MAKEFUN_OUTPUT_DIR=/tmp/mf-out-v1 node main.ts` → entry.txt,
  sha256 `793c0b2dcf09b6bc09ac2973d317d1214619157ee8cbf145ea85a8291227f64a`.
- After a structural rewrite of `main.ts` (turn 2), the output was
  byte-identical (same sha256), 126 characters, 1 sentence, 1 line.

## Bounty

- make.fun bounty "One Line, One Excuse"
  (`u-gendhis-one-line-one-excuse-cf344000`), $2 USDC, 8 paid places.
- Entries close 2026-12-07 03:20 UTC (10:20 WIB).
