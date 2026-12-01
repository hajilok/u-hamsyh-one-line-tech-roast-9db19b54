[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/hajilok/u-hamsyh-one-line-tech-roast-9db19b54/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/hajilok/u-hamsyh-one-line-tech-roast-9db19b54/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?ref=41fw6r6c)

# One-Line Tech Roast — Autocomplete Went To College

A tiny pure-Node program that writes one short line roasting AI to
`/output/entry.txt`.

## The line

> AI is just autocomplete that went to college and came back with opinions.

It roasts the technology itself — the confident model that is, at heart, a
prediction machine with a degree and a take on everything — in 73 characters,
inside the 160-character cap. No person is the butt of the joke; the setup
(autocomplete) snaps somewhere the reader did not see coming (college,
opinions).

## Run it

```bash
node main.ts            # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # or anywhere else
```

Requires Node 22 or later. The output is deterministic: the same line, every
run.

## License

MIT — see [LICENSE](LICENSE).
