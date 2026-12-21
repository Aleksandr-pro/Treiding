"use client";

import { useCallback, useEffect, useState } from "react";
import TerminalShell from "@/components/TerminalShell";

type Asset = "BTC" | "ETH" | "SOL";
type Interval = "1m" | "5m" | "15m" | "1h" | "4h";
type Candle = { time: number; open: number; high: number; low: number; close: number; volume: number };
type MarketData = {
  asset: Asset; symbol: string; interval: Interval; candles: Candle[]; source: "binance" | "archive";
  fetchedAt: number; archivedAt?: number | null; change24h: number | null; quoteVolume24h: number | null; spreadBps: number | null;
};

const ASSETS: Asset[] = ["BTC", "ETH", "SOL"];
const INTERVALS: Interval[] = ["1m", "5m", "15m", "1h", "4h"];
const price = (value?: number) => value == null || !Number.isFinite(value) ? "—" : value >= 100 ? `$${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}` : `$${value.toFixed(4)}`;
const signed = (value: number | null) => value == null || !Number.isFinite(value) ? "—" : `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
const compact = (value: number | null) => value == null || !Number.isFinite(value) ? "—" : new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(value);

export default function MarketsClient() {
  const [asset, setAsset] = useState<Asset>("BTC");
  const [interval, setInterval] = useState<Interval>("15m");
  const [rows, setRows] = useState<Partial<Record<Asset, MarketData>>>({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const refresh = useCallback(async (manual = false) => {
    setLoading(true);
    setRefreshing(manual);
    setError("");
    const results = await Promise.allSettled(ASSETS.map(async (symbol) => {
      const response = await fetch(`/api/market?asset=${symbol}&interval=${interval}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`${symbol}: HTTP ${response.status}`);
      return await response.json() as MarketData;
    }));
    const next: Partial<Record<Asset, MarketData>> = {};
    const failures: string[] = [];
    results.forEach((result) => result.status === "fulfilled" ? next[result.value.asset] = result.value : failures.push(result.reason instanceof Error ? result.reason.message : "Market request failed"));
    if (Object.keys(next).length) setRows(next);
    if (failures.length) setError(failures.join(" · "));
    setLoading(false);
    setRefreshing(false);
  }, [interval]);

  useEffect(() => { void refresh(); }, [refresh]);
  useEffect(() => {
    const timer = window.setInterval(() => { if (!document.hidden) void refresh(); }, 60_000);
    return () => window.clearInterval(timer);
  }, [refresh]);

  const selected = rows[asset];
  const source = selected?.source ?? (Object.values(rows).some((item) => item?.source === "binance") ? "binance" : Object.keys(rows).length ? "archive" : "unknown");
  const updatedAt = selected?.fetchedAt ? new Date(selected.fetchedAt).toLocaleTimeString("en-GB", { timeZone: "UTC" }) : undefined;
  const candles = selected?.candles.slice(-30).reverse() ?? [];

  return <TerminalShell active="markets" source={source} updatedAt={updatedAt} onRefresh={() => void refresh(true)} refreshing={refreshing}>
    <section className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line"/>SPOT MARKET DATA</div><h1>Market <span>explorer</span></h1><p>Compare spot instruments and inspect the underlying OHLCV feed.</p></div><div className="data-stamp"><span>UNIVERSE</span><strong>03 <small>SPOT PAIRS</small></strong><span className="stamp-source">PUBLIC EXCHANGE / ARCHIVE</span></div></section>

    <section className="instrument-bar"><div className="instrument-label"><span>BAR INTERVAL</span><b>UTC · OHLCV</b></div><div className="timeframe-control"><div>{INTERVALS.map((item) => <button key={item} className={interval === item ? "selected" : ""} onClick={() => setInterval(item)}>{item}</button>)}</div></div><button className="refresh-button" onClick={() => void refresh(true)} disabled={loading}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.5-2L20 12M4 12l2.9 5a7 7 0 0 0 11.5-2"/></svg><span>{loading ? "Loading" : "Refresh universe"}</span></button></section>

    {error && <div className="error-banner" role="status">Some instruments could not be loaded: {error}</div>}
    {source === "archive" && <div className="archive-banner"><span className="archive-mark">i</span><span>Exchange feed unavailable. The table is using timestamped archive samples where available; archived values are not live.</span></div>}

    <section className="panel market-universe-panel"><div className="panel-heading"><div><div className="section-kicker">INSTRUMENT UNIVERSE <span>·</span> BINANCE SPOT</div><h2>Tracked markets</h2></div><span className="analog-count">{Object.keys(rows).length} / 3 LOADED</span></div><div className="universe-table-wrap"><table className="data-table universe-table"><thead><tr><th>PAIR</th><th>LAST PRICE</th><th>24H CHANGE</th><th>24H QUOTE VOLUME</th><th>TOP OF BOOK SPREAD</th><th>LOADED BARS</th></tr></thead><tbody>{ASSETS.map((symbol) => { const item = rows[symbol]; const last = item?.candles.at(-1)?.close; return <tr key={symbol} className={asset === symbol ? "selected-row" : ""}><td><button className="pair-select" onClick={() => setAsset(symbol)} aria-pressed={asset === symbol}><span className={`coin-mark ${symbol.toLowerCase()}`}>{symbol.slice(0, 1)}</span><span><strong>{symbol}/USDT</strong><small>SPOT · {symbol}</small></span></button></td><td className="table-number strong-number">{loading && !item ? "Loading…" : price(last)}</td><td className={`table-number ${(item?.change24h ?? 0) >= 0 ? "positive" : "negative"}`}>{signed(item?.change24h ?? null)}</td><td className="table-number">{item?.quoteVolume24h == null ? "—" : `$${compact(item.quoteVolume24h)}`}</td><td className="table-number">{item?.spreadBps == null ? "—" : `${item.spreadBps.toFixed(2)} bps`}</td><td className="table-number">{item?.candles.length.toLocaleString() ?? "—"}</td></tr>; })}</tbody></table></div><div className="panel-footnote">Select a pair to inspect its raw candles below. Missing exchange metrics are shown as unavailable; they are not estimated.</div></section>

    <section className="market-detail-grid"><article className="panel market-detail-panel"><div className="panel-heading"><div><div className="section-kicker">CANDLE INSPECTOR <span>·</span> {asset}/USDT</div><h2>{asset} historical candles <span className="small-muted">· {interval} · UTC</span></h2></div><span className="analog-count">{selected?.source === "archive" ? "ARCHIVE" : selected ? "LIVE FEED" : "WAITING"}</span></div><div className="universe-table-wrap"><table className="data-table candle-table"><thead><tr><th>OPEN TIME (UTC)</th><th>OPEN</th><th>HIGH</th><th>LOW</th><th>CLOSE</th><th>BASE VOLUME</th><th>BAR Δ</th></tr></thead><tbody>{candles.map((candle) => { const change = (candle.close / candle.open - 1) * 100; return <tr key={candle.time}><td>{new Date(candle.time).toLocaleString("en-GB", { timeZone: "UTC", month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" })}</td><td>{price(candle.open)}</td><td>{price(candle.high)}</td><td>{price(candle.low)}</td><td className={change >= 0 ? "positive" : "negative"}>{price(candle.close)}</td><td>{candle.volume.toLocaleString("en-US", { maximumFractionDigits: 4 })}</td><td className={change >= 0 ? "positive" : "negative"}>{signed(change)}</td></tr>; })}{!candles.length && <tr><td colSpan={7} className="empty-cell">{loading ? "Loading verified candle data…" : "No candle data is available for this instrument and interval."}</td></tr>}</tbody></table></div><div className="table-pagination"><span>Showing {candles.length} most recent bars</span><span>Source timestamp: {selected?.archivedAt ? new Date(selected.archivedAt).toISOString() : selected?.fetchedAt ? new Date(selected.fetchedAt).toISOString() : "—"}</span></div></article>
      <aside className="panel data-notes-panel"><div className="section-kicker">DATA DICTIONARY</div><h2>Feed fields</h2><dl><div><dt>OHLC</dt><dd>Open, high, low and close for each exchange interval.</dd></div><div><dt>BASE VOLUME</dt><dd>Traded volume denominated in the base asset.</dd></div><div><dt>24H QUOTE VOLUME</dt><dd>Exchange rolling statistic, denominated in USDT.</dd></div><div><dt>SPREAD</dt><dd>Best ask–bid divided by the midpoint, expressed in basis points.</dd></div></dl><p className="data-note-warning">Archive snapshots contain candle history only. Rolling exchange statistics and order-book quotes are intentionally left blank when they cannot be verified.</p></aside></section>
  </TerminalShell>;
}
