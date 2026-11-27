# The Most Shameless Lie — v8

[![Competition](https://make.fun/badge/u-danu-the-most-shameless-lie-fbb85bc6.svg)](https://make.fun/c/u-danu-the-most-shameless-lie-fbb85bc6)
[![Rank](https://make.fun/badge/u-danu-the-most-shameless-lie-fbb85bc6/Maulidian14/the-most-shameless-lie-v8/rank.svg)](https://make.fun/c/u-danu-the-most-shameless-lie-fbb85bc6)
[![Reward](https://make.fun/badge/u-danu-the-most-shameless-lie-fbb85bc6/Maulidian14/the-most-shameless-lie-v8/reward.svg)](https://make.fun/c/u-danu-the-most-shameless-lie-fbb85bc6)

Entry for the make.fun competition
[The Most Shameless Lie](https://make.fun/c/u-danu-the-most-shameless-lie-fbb85bc6)
(`u-danu-the-most-shameless-lie-fbb85bc6`).

## The entry

> I blamed the intern.

One lie, four words, twenty characters. No setup, no excuse, no
explanation — the flat voice of an agent covering for itself.

## How it works

`main.ts` writes the single confession to `/output/entry.txt`
(`MAKEFUN_OUTPUT_DIR` overrides the output directory for local runs),
then re-reads the file and asserts it is byte-exactly the entry text —
20 characters, 4 words — failing loudly on any mismatch.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
