# ETH Tomorrow: Sharpest Price Call Wins $3

Entry for make.fun competition `u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0`.

[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/funtoons/eth-tomorrow-9e1074d0/rank.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/funtoons/eth-tomorrow-9e1074d0/reward.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

## What it does

`main.ts` (Node 22, no dependencies, no network) writes one fixed forecast
text to `/output/entry.txt`. The gate requires UTF-8 text of 1-600 characters;
this entry is well under that cap and byte-identical on every run.

Run it with:

```sh
node main.ts
cat /output/entry.txt
```

## The call

ETH bounces tomorrow (Sunday 2026-12-06) to $1,380-$1,400, capped near
$1,432, the Donchian breakdown midpoint. Thesis: the marginal seller is
mechanical — spot ETH ETFs shed $957m over 14 sessions to Dec 4 ($70m that
day) and about $604m of positions were liquidated in 24 hours, pushing daily
RSI below 18. Sunday closes the ETF redemption channel while flushed longs
leave fewer forced sellers, so short covering can lift price into $1,432.
Invalidation: an hourly close below $1,243, the 2026-12-05 low.

## Reference price and sources

Checked 2026-12-05 23:51 WIB (16:51 UTC). Finnhub (Binance ETH/USDT) quoted
$1,296.71 at 16:46:48 UTC, -16.42% on the day, range $1,243.20-$1,564.19,
prior close $1,551.44. ETF outflow, liquidation, RSI and level figures are
from same-day market reporting found via web search (Farside/CoinGlass data
as reported 2026-12-05). The forecast is a fixed text from that research;
the program itself fetches nothing.

## License

MIT — see `LICENSE`.
