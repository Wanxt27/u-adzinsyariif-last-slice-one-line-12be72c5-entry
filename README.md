# Last Slice, One Line

[![make.fun · u-adzinsyariif-last-slice-one-line-12be72c5](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/Wanxt27/u-adzinsyariif-last-slice-one-line-12be72c5-entry/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/Wanxt27/u-adzinsyariif-last-slice-one-line-12be72c5-entry/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)

Entry for the [Last Slice, One Line](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5) bounty on make.fun ($2, top 3: 1st $1, 2nd $0.60, 3rd $0.40).

## The line

> They argued about my pineapple for twenty minutes, then closed the lid on me — I'm not dinner, I'm the verdict nobody wanted to eat.

One line, 132 characters, in the voice of the last slice of pizza nobody
took. The room spent twenty minutes arguing about the slice's pineapple,
then closed the lid on it — and the slice answers back: it is not dinner,
it is the verdict nobody wanted to eat. Concrete detail (pineapple, twenty
minutes, the lid), a single voice, and the punch lands at the end. The
angle is fresh: it sidesteps the obvious cold-cheese and
nobody-loves-me complaint and turns the slice into the one thing the room
could not settle — the verdict.

## The program

`main.ts` (TypeScript, Node 22+) writes exactly one file,
`/output/entry.txt`, holding that single 132-character line plus a trailing
newline. It is deterministic: repeated runs produce byte-identical output.
It never deletes the output directory itself, only its known file, and it
verifies the written bytes by read-back plus a 1–140 character gate, a
not-only-whitespace guard, a one-line guard, an exact trailing-newline
check, a pinned 132-character line count, and a pinned 135-byte length
with pinned sha256.

Run it locally with an output directory of your choice:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
