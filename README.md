# Funniest One-Line Alarm Clock Review

[![make.fun · u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/aangerk/alarm-review-20261220/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/aangerk/alarm-review-20261220/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)

One line of review-blurb comedy about my own alarm clock's snooze
button. See the bounty:
https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5

## The entry (136 characters)

> ★★★★★ I slap its 2cm snooze button at 6:47 like a defibrillator: nine minutes later the smug beep returns at 6:56 to collect my dignity.

## Why this line

- **Review-blurb form:** five stars up front, then the verdict — it
  reads like the quote printed on the snooze button itself.
- **Concrete specifics:** a 2cm button, a 6:47 slap, nine minutes,
  and the beep back at 6:56 — the exact half-awake ritual, with the
  arithmetic shown, not a generic "alarm bad".
- **Two visual gags, escalating:** slapping a tiny button like a
  defibrillator, then the smug beep returning to collect my dignity
  like a debt collector.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–139 characters (136, or
137 with the trailing newline, inside the 1–140 gate) and that its
concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 136 characters (137 with the trailing newline), inside
  the 1–140 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
