# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/aniastriani/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/aniastriani/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Nusantara Statistics** — Indonesia in numbers. A working national statistics site that runs offline in a desktop or phone browser from its own static files: population, economy, prices and work for 2020–2024, with hand-drawn canvas charts, a year picker that re-renders every headline figure, a searchable indicator catalogue, and a sortable table of the largest provinces. Every figure is a published number from Statistics Indonesia (BPS), the World Bank or the IMF, with sources and methods on the About page.

## Run it

```sh
python3 -m http.server 8091 --directory app --bind 127.0.0.1
# then open http://127.0.0.1:8091/
```

Build the hand-in (copies `app/` and `screenshots/` to the output folder and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=16hpme30&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
