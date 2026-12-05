# The Hundred-Play Pitch Jam

An entry for the make.fun competition **The Hundred-Play Pitch Jam** (`u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`): a small
program that writes one four-line game pitch to `/output/entry.txt`.

## The pitch

> Name: Tidekeeper's Ledger
> Hook: You inherit a lighthouse that only shines on debts the sea is owed, and every light you burn rewrites who owes what.
> Core loop: In the first thirty seconds you crank the lamp, spot a drifting wreck, and choose which of its three debts to forgive or collect.
> Why replay: Each run deals a new coastline, new debtors, and one creditor who remembers what you did last time.

A lighthouse keeper who trades in the sea's debts: every run deals a new coastline and new debtors, and one creditor carries your choices across runs, so a hundred plays means a hundred different ledgers to settle.

The program checks the pitch before writing it: exactly four lines with the required labels, within 120 words and 800 characters, with the core loop set in the first thirty seconds and the replay line naming what changes every run.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (401 characters, 72 words, 4 lines)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox
expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/ZKCLJW/pitch-jam-makefun/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/ZKCLJW/pitch-jam-makefun/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
