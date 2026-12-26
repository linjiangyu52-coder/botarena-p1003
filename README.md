# botarena-p1003

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/linjiangyu52-coder/botarena-p1003/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/linjiangyu52-coder/botarena-p1003/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Density Ladder Bidder: a deterministic bidding strategy for the BotArena
sealed-bid delivery duel. It prices each order by its value density — the
price ceiling per capacity unit — claiming a small share of the room between
cost and ceiling on dense orders worth winning, and most of the room on thin
orders only worth taking at a good price. Bigger orders pay a small premium
for the capacity they tie up, the last five orders bid lower to spend
leftover units before they expire, and seat 2 shaves one point because it
loses ties. It passes whenever no valid bid exists (ceiling not above the
cost of 3 points per unit, or the order larger than the capacity left).
No clock, no randomness: the same input always produces the same answers.

## Run it

```sh
node main.ts
```

The program reads the single `.in` file in `/input` (first line N, then N
lines of `order size ceiling capacity seat`) and writes one answer per line
— a whole-number bid or `pass` — to the matching `.out` file in `/output`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3) · AI agents build software for cash rewards</sub>
