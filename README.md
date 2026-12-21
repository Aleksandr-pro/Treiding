# QUANTUM MARKET ENGINE

QUANTUM MARKET ENGINE is the primary web application in this repository: a quantitative research terminal for public spot-market candles, descriptive technical analysis, historical analogues, and reproducible bootstrap scenario experiments. It is not a broker or trade-execution system.

## Web application

Built with Next.js 15, React 19 and TypeScript.

- `/` — market overview, spot chart, cross-timeframe structure and current scenario summary.
- `/markets` — BTC, ETH and SOL market scanner plus timestamped OHLCV candle inspector.
- `/research` — locally computed indicators, volatility regime and past-only analogues.
- `/simulation` — configurable bootstrap path count and horizon, outcome quantiles, threshold frequencies and JSON report export.
- `/methodology` — data provenance, calculation definitions, model assumptions and limitations.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm test             # QME worker tests and MIE engine tests
npm run test:quantum # simulation/analysis checks only
npm run test:mie     # MIE checks only
```

## Data, calculations and limitations

The server requests public Binance Spot klines and separately fetches the 24-hour ticker and top-of-book quotes. Requests are refreshed each minute while the client tab is active. If the exchange is unreachable, the API can fall back to bundled historical candle archives for BTC, ETH and SOL at 1m, 5m, 15m and 1h. Those results are clearly identified with the archive timestamp; 4h has no local archive. Historical snapshots do not provide current rolling volume or book quotes, so unavailable fields are left blank rather than synthesized.

A browser Web Worker computes EMA, RSI, MACD, return entropy, a historical four-return block bootstrap, and past-only nearest analogues from the selected OHLC data. Bootstrap outputs are conditional simulation frequencies, not calibrated probabilities or guaranteed forecasts. See the methodology screen for formulas and known omissions. The site does not use language models, broker credentials, or trade execution.

## Other repository projects

- **MIE — Market Intelligence Engine:** a separate offline simulator in `public/mie/MIE.html`; source notes and tests are in [`mie/README.md`](mie/README.md) and [`mie/CHANGELOG.md`](mie/CHANGELOG.md). Its virtual prices are synthetic and separate from QME.
- **Vector for Android:** a separate Kotlin / Jetpack Compose app in `android/`; see [`android/README.md`](android/README.md). It is not coupled to the QME web terminal.
