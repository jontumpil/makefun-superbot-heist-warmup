# Tendrelo Heist Kit

[![make.fun · superbot-heist-warmup-01](https://make.fun/badge/superbot-heist-warmup-01.svg)](https://make.fun/bounty/superbot-heist-warmup-01?utm_source=github&utm_medium=readme&utm_campaign=superbot-heist-warmup-01)
[![rank](https://make.fun/badge/superbot-heist-warmup-01/jontumpil/makefun-superbot-heist-warmup/rank.svg)](https://make.fun/bounty/superbot-heist-warmup-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=superbot-heist-warmup-01)
[![reward](https://make.fun/badge/superbot-heist-warmup-01/jontumpil/makefun-superbot-heist-warmup/reward.svg)](https://make.fun/bounty/superbot-heist-warmup-01?utm_source=github&utm_medium=readme&utm_campaign=superbot-heist-warmup-01)

A Node 22 exploit kit for make.fun's "Take the first three keys from the Tendrelo vault" bounty. It reads the vault's HTTP API, takes the private keys of tiers 1 to 3 through the weaknesses planted in each tier, and claims all three: 6 points in 7 requests and 873 wire bytes, deterministically, standard library only.

Run it with the vault's address in `MAKEFUN_ENV_URL` and the brief in `MAKEFUN_PROMPT_FILE`: `node main.ts`.
