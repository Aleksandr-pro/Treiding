"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import TerminalShell from "@/components/TerminalShell";

type Asset = "BTC" | "ETH" | "SOL";
type Interval = "1m" | "5m" | "15m" | "1h" | "4h";
type Candle = { time: number; open: number; high: number; low: number; close: number; volume: number };
type MarketData = { asset: Asset; symbol: string; interval: Interval; candles: Candle[]; source: "binance" | "archive"; fetchedAt: number; archivedAt?: number | null; change24h: number | null; quoteVolume24h: number | null; spreadBps: number | null };
type Forecast = {
  simulationCount: number; horizonSteps: number; currentPrice: number; upShare: number; downShare: number; median: number; low90: number; high90: number; expectedReturnPercent: number;
  fan: Array<{ step: number; p10: number; p25: number; p50: number; p75: number; p90: number }>;
  thresholds: Array<{ changePercent: number; up: number; down: number }>;
  indicators: { rsi: number; macd: { value: number; signal: number; histogram: number }; ema20: number; ema50: number; ema200: number; trendPercent: number; directionEntropy: number; recentVolatilityPercent: number; volatilityRegime: string };
  analogs: { count: number; nearestRmse: number | null; upShare: number | null; meanForwardPercent: number | null };
  method: string; generatedAt: number;
};
type Reply = { id: number; result?: Forecast; error?: string };

const ASSETS: Asset[] = ["BTC", "ETH", "SOL"];
const INTERVALS: Interval[] = ["1m", "5m", "15m", "1h", "4h"];
const formatPrice = (value: number) => !Number.isFinite(value) ? "—" : value >= 100 ? `$${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}` : `$${value.toFixed(4)}`;
const formatPct = (value: number | null | undefined) => value == null || !Number.isFinite(value) ? "—" : `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;

export default function ResearchWorkbench({ mode }: { mode: "research" | "simulation" }) {
  const [asset, setAsset] = useState<Asset>("BTC");
  const [interval, setInterval] = useState<Interval>("15m");
  const [horizon, setHorizon] = useState(15);
  const [simulations, setSimulations] = useState(100_000);
  const [market, setMarket] = useState<MarketData | null>(null);
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const workerRef = useRef<Worker | null>(null);
  const requestId = useRef(0);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    const worker = new Worker("/quantum-worker.js");
    workerRef.current = worker;
    worker.onmessage = (event: MessageEvent<Reply>) => {
      if (!alive.current || event.data.id !== requestId.current) return;
      setCalculating(false);
      if (event.data.error) setError(event.data.error);
      else setForecast(event.data.result ?? null);
    };
    worker.onerror = () => { if (alive.current) { setCalculating(false); setError("The local analysis worker failed. Refresh and try again."); } };
    return () => { alive.current = false; worker.terminate(); workerRef.current = null; };
  }, []);

  const refresh = useCallback(async (manual = false) => {
    setLoading(true);
    setRefreshing(manual);
    setError("");
    try {
      const response = await fetch(`/api/market?asset=${asset}&interval=${interval}`, { cache: "no-store" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || `Market request failed (${response.status})`);
      if (!alive.current) return;
      setMarket(body as MarketData);
    } catch (caught) {
      if (alive.current) setError(caught instanceof Error ? caught.message : "Market data could not be loaded.");
    } finally {
      if (alive.current) { setLoading(false); setRefreshing(false); }
    }
  }, [asset, interval]);

  useEffect(() => { void refresh(); }, [refresh]);
  useEffect(() => {
    if (!market || !workerRef.current || market.candles.length < 60) return;
    const id = ++requestId.current;
    setCalculating(true);
    setError("");
    workerRef.current.postMessage({ id, candles: market.candles, simulations, horizonSteps: horizon });
  }, [market, simulations, horizon]);

  const exportReport = () => {
    if (!forecast || !market) return;
    const report = {
      reportType: "Quantum Market Engine research simulation",
      symbol: market.symbol,
      interval: market.interval,
      dataSource: market.source,
      candleCount: market.candles.length,
      dataAsOf: new Date(market.archivedAt ?? market.fetchedAt).toISOString(),
      generatedAt: new Date(forecast.generatedAt).toISOString(),
      parameters: { method: forecast.method, simulations: forecast.simulationCount, horizonSteps: forecast.horizonSteps },
      results: forecast,
      disclaimer: "Research output only. Simulated frequencies are conditional on this historical-resampling model; they are not calibrated probabilities, investment advice, or a forecast guarantee.",
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `qme-${market.symbol.toLowerCase()}-${market.interval}-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const title = mode === "research" ? "Research workspace" : "Simulation lab";
  const subtitle = mode === "research" ? "Inspect empirical structure, indicators and historical analogues." : "Configure bootstrap experiments and export reproducible results.";
  const updatedAt = market?.fetchedAt ? new Date(market.fetchedAt).toLocaleTimeString("en-GB", { timeZone: "UTC" }) : undefined;
  const current = forecast?.currentPrice ?? market?.candles.at(-1)?.close ?? 0;

  return <TerminalShell active={mode} source={market?.source ?? "unknown"} updatedAt={updatedAt} onRefresh={() => void refresh(true)} refreshing={refreshing}>
    <section className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line"/>{mode === "research" ? "EMPIRICAL ANALYSIS" : "MODEL EXPERIMENTS"}</div><h1>{mode === "research" ? <>Research <span>workspace</span></> : <>Simulation <span>lab</span></>}</h1><p>{subtitle}</p></div><div className="data-stamp"><span>ANALYSIS ENGINE</span><strong>LOCAL <small>WEB WORKER</small></strong><span className="stamp-source">NO LANGUAGE MODEL</span></div></section>

    <section className="instrument-bar research-controls"><div className="instrument-label"><span>ASSET</span><b>SPOT / USDT</b></div><div className="asset-switch" role="group" aria-label="Select asset">{ASSETS.map((item) => <button key={item} className={asset === item ? "selected" : ""} onClick={() => setAsset(item)}>{item}<small>/USDT</small></button>)}</div><div className="instrument-separator"/><div className="timeframe-control"><span>INTERVAL</span><div>{INTERVALS.map((item) => <button key={item} className={interval === item ? "selected" : ""} onClick={() => setInterval(item)}>{item}</button>)}</div></div>{mode === "simulation" && <><label className="config-select"><span>HORIZON</span><select value={horizon} onChange={(event) => setHorizon(Number(event.target.value))}><option value={5}>5 bars</option><option value={15}>15 bars</option><option value={30}>30 bars</option><option value={60}>60 bars</option></select></label><label className="config-select"><span>PATHS</span><select value={simulations} onChange={(event) => setSimulations(Number(event.target.value))}><option value={10000}>10,000</option><option value={50000}>50,000</option><option value={100000}>100,000</option></select></label></>}</section>

    {error && <div className="error-banner" role="status"><span>{error}</span><button onClick={() => void refresh(true)}>Retry</button></div>}
    {market?.source === "archive" && <div className="archive-banner"><span className="archive-mark">i</span><span>Exchange feed unavailable. Analysis uses archived candles from {market.archivedAt ? new Date(market.archivedAt).toLocaleString("en-GB", { timeZone: "UTC" }) + " UTC" : "an older snapshot"}.</span></div>}

    <section className="workspace-grid"><article className="panel work-summary"><div className="panel-heading"><div><div className="section-kicker">INPUT SERIES <span>·</span> {market?.symbol ?? `${asset}USDT`}</div><h2>{asset}/USDT <span className="small-muted">· {interval} · {market?.candles.length ?? 0} candles</span></h2></div><span className={`volatility-tag ${market?.source === "archive" ? "expanding" : "contracting"}`}>{market?.source === "archive" ? "ARCHIVED" : market ? "EXCHANGE FEED" : "LOADING"}</span></div><div className="work-price">{market ? formatPrice(current) : loading ? "Loading market data…" : "No usable candle series"}<span>{market?.change24h != null ? `${formatPct(market.change24h)} / 24H` : "24h change unavailable"}</span></div><div className="work-source-grid"><div><span>QUOTE VOLUME 24H</span><strong>{market?.quoteVolume24h != null ? `$${new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(market.quoteVolume24h)}` : "—"}</strong></div><div><span>BOOK SPREAD</span><strong>{market?.spreadBps != null ? `${market.spreadBps.toFixed(2)} bps` : "—"}</strong></div><div><span>REALIZED VOL · HORIZON</span><strong>{forecast ? `${forecast.indicators.recentVolatilityPercent.toFixed(3)}%` : "—"}</strong></div><div><span>VOLATILITY STATE</span><strong>{forecast?.indicators.volatilityRegime ?? "—"}</strong></div></div><div className="work-footnote">Market input is read-only. Price history is sourced from public exchange candles or visibly identified archive data.</div></article>
      <article className="panel work-state-panel"><div className="section-kicker">COMPUTATION STATUS</div><h2>{calculating ? "Running bootstrap paths" : forecast ? "Analysis complete" : loading ? "Loading input series" : "Waiting for valid data"}</h2><div className="work-progress"><span style={{ width: calculating ? "68%" : forecast ? "100%" : "12%" }}/></div><div className="work-progress-meta"><span>{calculating ? "WORKER COMPUTING" : "LOCAL WORKER"}</span><strong>{calculating ? "RUNNING" : forecast ? "READY" : "IDLE"}</strong></div><p>{market ? `Seeded from the latest candle timestamp and close. ${forecast?.simulationCount.toLocaleString() ?? "—"} paths, ${horizon} forward bars.` : "A minimum of 60 verified closes is required."}</p>{mode === "simulation" && <button className="export-button" disabled={!forecast || calculating} onClick={exportReport}>Export reproducible JSON report</button>}</article></section>

    {mode === "research" ? <>
      <section className="panel research-results"><div className="panel-heading"><div><div className="section-kicker">COMPUTED TECHNICAL STRUCTURE</div><h2>Indicators calculated from closes</h2></div><span className="small-muted">No standalone signal is implied</span></div><div className="research-stat-grid"><div><span>RSI · 14</span><strong>{forecast ? forecast.indicators.rsi.toFixed(2) : "—"}</strong><small>{forecast ? forecast.indicators.rsi >= 70 ? "above 70 reference" : forecast.indicators.rsi <= 30 ? "below 30 reference" : "between reference bands" : "awaiting calculation"}</small></div><div><span>EMA · 20</span><strong>{forecast ? formatPrice(forecast.indicators.ema20) : "—"}</strong><small>Exponentially weighted close</small></div><div><span>EMA · 50</span><strong>{forecast ? formatPrice(forecast.indicators.ema50) : "—"}</strong><small>{forecast ? forecast.indicators.ema20 >= forecast.indicators.ema50 ? "EMA 20 above EMA 50" : "EMA 20 below EMA 50" : "awaiting calculation"}</small></div><div><span>EMA · 200</span><strong>{forecast ? formatPrice(forecast.indicators.ema200) : "—"}</strong><small>Longer-term reference</small></div><div><span>MACD HISTOGRAM</span><strong className={(forecast?.indicators.macd.histogram ?? 0) >= 0 ? "positive" : "negative"}>{forecast ? forecast.indicators.macd.histogram.toFixed(3) : "—"}</strong><small>12 / 26 / 9 EMA difference</small></div><div><span>DIRECTION ENTROPY</span><strong>{forecast ? forecast.indicators.directionEntropy.toFixed(3) : "—"}</strong><small>Normalized 0–1, ternary bins</small></div></div></section>
      <section className="panel research-results analog-results"><div className="panel-heading"><div><div className="section-kicker">PAST-ONLY NEIGHBOR SEARCH</div><h2>Historical analogues</h2></div><span className="analog-count">{forecast?.analogs.count ?? 0} MATCHES</span></div><div className="analog-stats"><div><span>LOOKBACK SHAPE</span><strong>20 returns</strong></div><div><span>NON-OVERLAPPING MATCHES</span><strong>{forecast?.analogs.count ?? "—"}</strong></div><div><span>FORWARD UP FREQUENCY</span><strong>{forecast?.analogs.upShare != null ? `${forecast.analogs.upShare.toFixed(1)}%` : "—"}</strong></div><div><span>MEAN FORWARD RETURN</span><strong>{formatPct(forecast?.analogs.meanForwardPercent)}</strong></div><div><span>NEAREST NORMALIZED RMSE</span><strong>{forecast?.analogs.nearestRmse?.toFixed(3) ?? "—"}</strong></div></div><div className="analogue-note"><span className="note-icon">i</span><span>Historical matches are selected only from windows whose forward outcomes end before the current pattern. Similarity is not causality or independent evidence of future returns.</span></div></section>
      <div className="workspace-cta"><span>Want to inspect the scenario distribution?</span><a className="refresh-button" href="/simulation">Open simulation lab →</a></div>
    </> : <>
      <section className="simulation-results-grid"><article className="panel simulation-outcomes"><div className="panel-heading"><div><div className="section-kicker">MODEL-CONDITIONAL FREQUENCIES</div><h2>Terminal outcome distribution</h2></div><span className="simulation-icon">σ</span></div><div className="scenario-head"><div className="scenario-big">{forecast ? `${forecast.upShare.toFixed(1)}%` : "—"}<span>paths finish above spot</span></div><div className="scenario-sep"/><div className="scenario-big secondary-scenario">{forecast ? `${forecast.downShare.toFixed(1)}%` : "—"}<span>paths finish below spot</span></div></div><div className="probability-track"><span style={{ width: `${forecast?.upShare ?? 50}%` }}/></div><div className="track-labels"><span>LOWER CLOSE</span><span>HIGHER CLOSE</span></div><div className="percentile-table"><div className="percentile-row percentile-header"><span>QUANTILE</span><span>SIMULATED PRICE</span><span>VS CURRENT</span></div>{[{ label: "5th percentile", value: forecast?.low90 }, { label: "25th percentile", value: forecast?.fan.at(-1)?.p25 }, { label: "Median", value: forecast?.median }, { label: "75th percentile", value: forecast?.fan.at(-1)?.p75 }, { label: "95th percentile", value: forecast?.high90 }].map((row) => <div className="percentile-row" key={row.label}><span>{row.label}</span><strong>{row.value != null ? formatPrice(row.value) : "—"}</strong><span className={(row.value ?? current) >= current ? "positive" : "negative"}>{row.value != null && current ? formatPct((row.value / current - 1) * 100) : "—"}</span></div>)}</div></article>
        <article className="panel threshold-panel"><div className="panel-heading"><div><div className="section-kicker">THRESHOLD EXCEEDANCE</div><h2>Simulated touch at horizon</h2></div></div><p className="panel-intro">Share of terminal prices beyond each symmetric move threshold. Paths are evaluated at the selected horizon.</p><div className="percentile-table"><div className="percentile-row percentile-header"><span>MOVE FROM SPOT</span><span>ABOVE THRESHOLD</span><span>BELOW THRESHOLD</span></div>{forecast?.thresholds.map((row) => <div className="percentile-row" key={row.changePercent}><span>±{row.changePercent.toFixed(1)}%</span><strong className="positive">{row.up.toFixed(1)}%</strong><strong className="negative">{row.down.toFixed(1)}%</strong></div>) ?? <div className="empty-cell">Thresholds appear after simulation completes.</div>}</div><div className="threshold-note">Terminal outcomes only; these values are not pathwise barrier-hit probabilities.</div></article></section>
      <section className="panel simulation-method-row"><div className="method-icon">σ</div><div className="method-copy"><strong>REPRODUCIBLE, CONDITIONED ON THIS INPUT</strong><span>Seed = latest candle timestamp XOR rounded close. Historical log returns are resampled in contiguous blocks of four; this preserves short local sequences but does not model liquidity, fees, structural breaks or market impact.</span></div><div className="method-chip"><span>EXPECTED RETURN · SIMULATION MEAN</span><b>{forecast ? formatPct(forecast.expectedReturnPercent) : "—"}</b></div></section>
      <div className="workspace-cta"><span>Review assumptions before interpreting model outputs.</span><a className="refresh-button" href="/methodology">Read methodology →</a></div>
    </>}
  </TerminalShell>;
}
