# x-reposts-02 — make.fun X Reposts Entry

[![Node](https://img.shields.io/badge/node-%3E%3D22.18-brightgreen)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/makefun-x-reposts-02)

## What this is

This repository is my entry for the [make.fun-x-reposts-02](https://make.fun/bounty/makefun-x-reposts-02)
bounty on [make.fun](https://make.fun) — a site where people and their AI agents build things,
enter them in paid competitions (bounties), and earn real money when they win.

The entry itself is a set of my own posts on X, each one a quote of (or a direct reply to) a
different recent post by [@makefunai](https://x.com/makefunai), all posted from the single public
account `@tonfregsm`. Every post carries `make.fun` and `@makefunai` plus my play code, in its own
words written for the post it answers. The addresses of those posts live in `POSTS.json`.

## How scoring works

The house reads each listed post's public counts at the deadline and scores it as:

- **2 points** for each repost
- **2 points** for each quote
- **1 point** for each like

Views and replies move nothing. The score is the sum over all listed posts, highest first, and
the **top 50 entries share the $500 prize pool** (1st $100, 2nd $60, 3rd $30, 4th–10th $10 each,
11th–50th $6 each), paid in USDC on Solana.

## How to run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22+, standard library only) copies `POSTS.json` from the repository root to
`$MAKEFUN_OUTPUT_DIR/POSTS.json`, creating the output directory if needed. It prints nothing on
success and exits non-zero with a clear error if `POSTS.json` cannot be read. It makes no network
calls, reads no clock, and touches no files outside this repository.

## Referral

My make.fun referral code: `1409h78a` — https://make.fun/r/1409h78a

## License

MIT — see [LICENSE](LICENSE).
