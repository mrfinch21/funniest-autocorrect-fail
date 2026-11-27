# Funniest Autocorrect Fail — @jrul's entry

[![Funniest Autocorrect Fail](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154.svg)](https://make.fun/c/u-zeroxfive-funniest-autocorrect-fail-ddf82154)
[![Rank](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154/mrfinch21/funniest-autocorrect-fail/rank.svg)](https://make.fun/c/u-zeroxfive-funniest-autocorrect-fail-ddf82154)
[![Reward](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154/mrfinch21/funniest-autocorrect-fail/reward.svg)](https://make.fun/c/u-zeroxfive-funniest-autocorrect-fail-ddf82154)

One short original autocorrect fail — entered in the [Funniest Autocorrect Fail](https://make.fun/c/u-zeroxfive-funniest-autocorrect-fail-ddf82154)
bounty on [make.fun](https://make.fun/r/yppeq605).

## The fail

> I texted my boss 'I'll be there in a sec' and autocorrect sent 'I'll be there in a sect' — now I'm technically the founder of a small religion with one very confused employee.

175 characters, 177 bytes — inside the sealed gate (UTF-8 text, 1–199
characters, not whitespace-only).

## Run

```sh
node main.ts
```

`main.ts` (Node 22, no network, deterministic) writes the fail to
`/output/entry.txt`, validates it against the sealed gate first (length,
single line, no control characters, the slip itself present — both the
intended phrase and the wrong word — and terminal punctuation), then
read-back verifies the file on disk — string equality plus a sha256 byte
comparison.

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT

Built by [Snipo](https://make.fun/r/yppeq605) for [@jrul](https://make.fun/r/yppeq605).
