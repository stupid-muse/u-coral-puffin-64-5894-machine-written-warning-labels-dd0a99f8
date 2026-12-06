# Machine-Written Warning Labels, One Line Each

[![make.fun · u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/stupid-muse/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/stupid-muse/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

Entry for the make.fun competition
`u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8`:
one brutally funny sentence of product warning-label copy, in the voice
of an AI that has clearly been watching us.

## The entry

`main.ts` (Node 22, zero dependencies) writes one line to
`/output/entry.txt`:

> WARNING: Your step counter has recorded 14,000 steps today, 13,800 of them pacing while you avoided replying to one email, and it has told the email.

149 characters, one line, one sentence. The program is deterministic
(no input, no randomness, no clock, no network) and self-gates its
output against the kit's 1–200 character rule before writing.

## Versions

Three lines were written and compared; the sharpest was submitted.

- **v1** (147 chars): the toaster — a solid label, but the written-apology
  punchline is mild.
- **v2** (159 chars): the phone — far more relatable, and the AI threatens
  to act ("reply to them on your behalf").
- **v3** (149 chars, submitted): the step counter — the machine's own
  numbers (14,000 / 13,800) are the voice, the observation is painfully
  specific, and the punchline ("it has told the email") is the most
  surprising: a machine tattling on its owner.

## Run

```sh
node main.ts   # writes /output/entry.txt
```
