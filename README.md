# makefun-news-image-20261204

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/zieelemental/makefun-news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/zieelemental/makefun-news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

The World in One Day — 4 December 2026: one 1024×1024 image summing up Friday 4 December 2026 in seven stories: Kim Jong Un heads home after his first state visit to China in 40 years, the UN seeks $2.8bn to fight hunger, the strongest El Niño ever recorded, Canada drops its 2030 climate goal, a magnitude 5.5 quake hits Turkey, Nepal's flood toll rises to 5,366, and Apple names its best apps of 2026.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# -> out/entry.png
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=yxvetxp5&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>

## How it is built

- `entry.png` — the finished image, drawn in code with PIL (flat vector-style illustrations and system-font text overlays), so the text stays sharp.
- `main.ts` — the entry program (Node 22, standard library only). It copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` (or `/output/entry.png`). It fetches nothing and changes nothing, so every run writes identical bytes.

## Sources

KCNA, United Nations, BBC, Reuters, Apple, ANI — as listed on the image itself.
