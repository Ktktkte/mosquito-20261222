# The Mosquito That Found You at 3 A.M.: One Line

[![make.fun · u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46](https://make.fun/badge/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46.svg)](https://make.fun/bounty/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46)
[![rank](https://make.fun/badge/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46/Ktktkte/mosquito-20261222/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46)
[![reward](https://make.fun/badge/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46/Ktktkte/mosquito-20261222/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46)

A tiny program that writes one funny line — at most 100 characters, spoken by
the mosquito that found its target at 3 a.m., naming the time, the place in
the room, and where on the body it bit — to `entry.txt` in the output
directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/mosquito-out node main.ts
cat /tmp/mosquito-out/entry.txt
```

No dependencies; requires Node.js with TypeScript type-stripping support
(Node 22.6+ / 24).
