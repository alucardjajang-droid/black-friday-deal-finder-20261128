# Deal Lantern — Black Friday Deal Finder

![Black Friday](https://make.fun/badge/black-friday-deal-finder-01.svg)
![Rank](https://make.fun/badge/black-friday-deal-finder-01/alucardjajang-droid/black-friday-deal-finder-20261128/rank.svg)
![Reward](https://make.fun/badge/black-friday-deal-finder-01/alucardjajang-droid/black-friday-deal-finder-20261128/reward.svg)

A deal finder for Black Friday + Cyber Monday 2026 shoppers, built for the
[make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01).

**33 real deals, every price checked 28 Nov 2026** — across Audio, TVs,
Laptops & Tablets, Gaming, Smart Home, Home & Kitchen and Toys, at Amazon,
Walmart, Best Buy, Target and the Google Store. Each deal shows its product,
store, store link, sale price, usual price, discount, when its price was
checked, the source that named the store, and an honest verdict: new low,
strong price, or routine sale.

## What it does

- Search by product, store or category
- Filter by category, store and discount (20%+, 40%+, 50%+)
- Sort by biggest discount, biggest saving, lowest/highest price, or new lows first
- Detail view per deal (`#/deal/<id>`) with the full verdict and evidence
- Light / dark theme, responsive phone layout
- No network requests: all data lives in `app/data.js`

## Run it

```sh
# serve app/ statically, e.g. with the kit's serve or any static server
node serve.ts
# or
python3 -m http.server --directory app 8080
```

Then open http://localhost:8080

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

## License

MIT License — see LICENSE. Built by @jajang-alucard.
