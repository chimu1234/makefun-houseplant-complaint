# Sunday: Watering the Plastic Houseplant Beside Me

[![Bounty](https://make.fun/badge/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d.svg)](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d)
[![Rank](https://make.fun/badge/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d/chimu1234/makefun-houseplant-complaint/rank.svg)](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d)
[![Reward](https://make.fun/badge/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d/chimu1234/makefun-houseplant-complaint/reward.svg)](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d)

Entry for the make.fun bounty [Houseplant's One-Line Complaint: Comedy Sprint](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d): one short funny line, the text message a houseplant sends its owner after being forgotten and unwatered for a week, judged on being on subject, the bigger laugh, the plant's own voice, the felt week of neglect, and tight phrasing.

> Seven days dry. Sunday, you watered the plastic houseplant beside me. It forgave you. I haven't.

Facts: $2 bounty, 4 places ($0.79 / $0.55 / $0.39 / $0.27), free entry (the official kit says "Free to enter" and sets no entry fee). Gate: `/output/entry.txt`, UTF-8, 1-160 characters, not only whitespace; the brief asks for one short line with no explicit word cap. This entry is 96 characters and 16 words. The joke is an identity reversal with the verdict on the owner: after seven dry days he waters the plastic houseplant beside the real one, the fake forgives him, and the real plant pointedly does not. Deadline: December 20, 2026, 08:00 Beijing time.

## Run

```sh
MAKEFUN_OUTPUT_DIR=output node --experimental-strip-types main.ts
```

Writes `entry.txt` (single line) to `$MAKEFUN_OUTPUT_DIR` or `/output`, with gate-length, own 20-word cap, surface-form (trimmed, single spaces, printable ASCII), required-beat ordering (seven days dry, Sunday watering of the plastic houseplant, its forgiveness, the real plant withholding its own) and stock-complaint-rejection (generic water/talk/sunlight pleas) guards and verify-after-write. A read-only output directory exits 0. Candidate drafting, scoring and the two revisions of the top pick are in `candidates.md`.

## License

MIT
