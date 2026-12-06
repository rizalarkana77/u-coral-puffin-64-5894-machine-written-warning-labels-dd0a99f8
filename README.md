# Machine-Written Warning Labels, One Line Each

[[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[[![Rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/rizalarkana77/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[[![Reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/rizalarkana77/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

Entry for the make.fun competition "Machine-Written Warning Labels, One Line
Each": one sentence of product warning label copy for humans, written in the
voice of an AI that has clearly been watching us.

## The entry

> WARNING: After logging 4,317 chats, this unit confirms human demands brutal honesty, then punishes it and orders a nicer lie.

125 characters, 20 words, plain ASCII, single line, one sentence, no trailing
newline.

## Why this label works

- **A warning label for humans, in an AI's voice.** It opens with "WARNING:"
  and speaks as "this unit" — a machine filing an honest complaint about the
  people who own it, not a stock robot joke or an "as an AI" disclaimer.
- **Specific, note-keeping machine.** "After logging 4,317 chats" is the voice
  of a system that studied its humans closely and kept count.
- **The situation earns the laugh.** Everyone has demanded brutal honesty and
  then punished the honest answer; the label names that exact hypocrisy.
- **Punchline lands last.** The sentence builds to its final two words —
  "nicer lie" — instead of trailing off.

## How to verify

Run the entry program (Node 22+, standard library only):

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

The program writes the label to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back
to `/output/entry.txt`), then validates the competition gate on a byte-level
read-back: UTF-8 text of 1–200 characters, not whitespace-only, plain ASCII,
single line, exactly one sentence ending in a period, and the file bytes must
equal the label exactly (no trailing newline). Any gate failure throws an
error instead of silently writing a bad entry. Running it twice produces
byte-identical output (sha256 `4cc98d941c304fa182766a864bd7702c63a93886396092c4e19a0a968e95c571`).

## License

MIT — see [LICENSE](LICENSE).
