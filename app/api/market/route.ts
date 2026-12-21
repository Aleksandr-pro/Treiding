import { NextResponse } from "next/server";
import BTC1m from "../../../android/app/src/main/assets/market/BTC1m.json";
import BTC5m from "../../../android/app/src/main/assets/market/BTC5m.json";
import BTC15m from "../../../android/app/src/main/assets/market/BTC15m.json";
import BTC1h from "../../../android/app/src/main/assets/market/BTC1h.json";
import ETH1m from "../../../android/app/src/main/assets/market/ETH1m.json";
import ETH5m from "../../../android/app/src/main/assets/market/ETH5m.json";
import ETH15m from "../../../android/app/src/main/assets/market/ETH15m.json";
import ETH1h from "../../../android/app/src/main/assets/market/ETH1h.json";
import SOL1m from "../../../android/app/src/main/assets/market/SOL1m.json";
import SOL5m from "../../../android/app/src/main/assets/market/SOL5m.json";
import SOL15m from "../../../android/app/src/main/assets/market/SOL15m.json";
import SOL1h from "../../../android/app/src/main/assets/market/SOL1h.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SYMBOLS = {
  BTC: "BTCUSDT",
  ETH: "ETHUSDT",
  SOL: "SOLUSDT",
} as const;

const INTERVALS = ["1m", "5m", "15m", "1h", "4h"] as const;
type Asset = keyof typeof SYMBOLS;
type Interval = (typeof INTERVALS)[number];
type Source = "binance" | "archive";

const ARCHIVES: Record<string, readonly (readonly number[])[]> = {
  BTC1m,
  BTC5m,
  BTC15m,
  BTC1h,
  ETH1m,
  ETH5m,
  ETH15m,
  ETH1h,
  SOL1m,
  SOL5m,
  SOL15m,
  SOL1h,
};

function toCandles(rows: readonly (readonly unknown[])[]) {
  return rows
    .filter((row) => row.length >= 6)
    .map((row) => ({
      time: Number(row[0]),
      open: Number(row[1]),
      high: Number(row[2]),
      low: Number(row[3]),
      close: Number(row[4]),
      volume: Number(row[5]),
    }))
    .filter(
      (candle) =>
        Number.isFinite(candle.time) &&
        Number.isFinite(candle.open) &&
        Number.isFinite(candle.high) &&
        Number.isFinite(candle.low) &&
        Number.isFinite(candle.close) &&
        Number.isFinite(candle.volume) &&
        candle.low > 0 &&
        candle.low <= Math.min(candle.open, candle.close) &&
        candle.high >= Math.max(candle.open, candle.close) &&
        candle.volume >= 0,
    );
}

async function fetchJson(url: string): Promise<unknown> {
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8_000) });
  if (!response.ok) throw new Error(`Market provider returned HTTP ${response.status}`);
  return response.json();
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const asset = url.searchParams.get("asset")?.toUpperCase() ?? "BTC";
  const interval = url.searchParams.get("interval") ?? "15m";

  if (!(asset in SYMBOLS)) {
    return NextResponse.json({ error: "Unsupported asset" }, { status: 400 });
  }
  if (!INTERVALS.includes(interval as Interval)) {
    return NextResponse.json({ error: "Unsupported interval" }, { status: 400 });
  }

  const selectedAsset = asset as Asset;
  const selectedInterval = interval as Interval;
  const exchangeSymbol = SYMBOLS[selectedAsset];
  const baseUrl = "https://data-api.binance.vision/api/v3";

  try {
    const [klineData, tickerData, bookData] = await Promise.all([
      fetchJson(`${baseUrl}/klines?symbol=${exchangeSymbol}&interval=${selectedInterval}&limit=1000`),
      fetchJson(`${baseUrl}/ticker/24hr?symbol=${exchangeSymbol}`).catch(() => null),
      fetchJson(`${baseUrl}/ticker/bookTicker?symbol=${exchangeSymbol}`).catch(() => null),
    ]);

    if (!Array.isArray(klineData)) throw new Error("Invalid candle response");
    const candles = toCandles(klineData as readonly (readonly unknown[])[]);
    if (candles.length < 100) throw new Error("Market provider returned too few candles");

    const ticker = tickerData as { priceChangePercent?: string; quoteVolume?: string } | null;
    const book = bookData as { bidPrice?: string; askPrice?: string } | null;
    const bid = Number(book?.bidPrice);
    const ask = Number(book?.askPrice);
    const mid = (bid + ask) / 2;

    return NextResponse.json({
      asset: selectedAsset,
      symbol: exchangeSymbol,
      interval: selectedInterval,
      candles,
      source: "binance" satisfies Source,
      fetchedAt: Date.now(),
      change24h: Number.isFinite(Number(ticker?.priceChangePercent)) ? Number(ticker?.priceChangePercent) : null,
      quoteVolume24h: Number.isFinite(Number(ticker?.quoteVolume)) ? Number(ticker?.quoteVolume) : null,
      spreadBps: bid > 0 && ask > 0 && ask >= bid ? ((ask - bid) / mid) * 10_000 : null,
    });
  } catch (error) {
    const archivedRows = ARCHIVES[`${selectedAsset}${selectedInterval}`];
    if (archivedRows) {
      const candles = toCandles(archivedRows);
      const minutesPerCandle: Record<Interval, number> = { "1m": 1, "5m": 5, "15m": 15, "1h": 60, "4h": 240 };
      const candlesPerDay = Math.round((24 * 60) / minutesPerCandle[selectedInterval]);
      const prior = candles.length > candlesPerDay ? candles[candles.length - 1 - candlesPerDay]?.close : null;
      const last = candles.at(-1)?.close;
      const archivedChange = prior && last ? (last / prior - 1) * 100 : null;
      return NextResponse.json({
        asset: selectedAsset,
        symbol: exchangeSymbol,
        interval: selectedInterval,
        candles,
        source: "archive" satisfies Source,
        fetchedAt: Date.now(),
        archivedAt: candles.at(-1)?.time ?? null,
        change24h: archivedChange,
        quoteVolume24h: null,
        spreadBps: null,
        fallbackReason: error instanceof Error ? error.message : "Live market data unavailable",
      });
    }

    return NextResponse.json(
      { error: "Live data is unavailable and no archive exists for this interval." },
      { status: 503 },
    );
  }
}
