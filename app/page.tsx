"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Asset = "BTC" | "ETH" | "SOL";
type Interval = "1m" | "5m" | "15m" | "1h" | "4h";
type Candle = { time: number; open: number; high: number; low: number; close: number; volume: number };
type MarketData = {
  asset: Asset;
  symbol: string;
  interval: Interval;
  candles: Candle[];
  source: "binance" | "archive";
  fetchedAt: number;
  archivedAt?: number | null;
  change24h: number | null;
  quoteVolume24h: number | null;
  spreadBps: number | null;
  fallbackReason?: string;
};
type Forecast = {
  simulationCount: number;
  horizonSteps: number;
  currentPrice: number;
  upShare: number;
  downShare: number;
  median: number;
  low90: number;
  high90: number;
  expectedReturnPercent: number;
  fan: Array<{ step: number; p10: number; p25: number; p50: number; p75: number; p90: number }>;
  thresholds: Array<{ changePercent: number; up: number; down: number }>;
  indicators: {
    rsi: number;
    macd: { value: number; signal: number; histogram: number };
    ema20: number;
    ema50: number;
    ema200: number;
    trendPercent: number;
    directionEntropy: number;
    recentVolatilityPercent: number;
    volatilityRegime: string;
  };
  analogs: { count: number; nearestRmse: number | null; upShare: number | null; meanForwardPercent: number | null };
  method: string;
  generatedAt: number;
};
type AnalysisWorkerReply = { id: number; result?: Forecast; error?: string };

const ASSETS: Asset[] = ["BTC", "ETH", "SOL"];
const INTERVALS: Interval[] = ["1m", "5m", "15m", "1h", "4h"];
const MONEY = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const PRICE_FORMAT = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function formatPrice(value: number) {
  if (!Number.isFinite(value)) return "—";
  if (value >= 100) return `$${PRICE_FORMAT.format(value)}`;
  if (value >= 1) return `$${value.toFixed(3)}`;
  return `$${value.toFixed(5)}`;
}

function formatCompact(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(value);
}

function signed(value: number | null, digits = 2) {
  if (value === null || !Number.isFinite(value)) return "—";
  return `${value > 0 ? "+" : ""}${value.toFixed(digits)}%`;
}

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "grid") return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
  if (name === "chart") return <svg {...common}><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 6-7"/></svg>;
  if (name === "layers") return <svg {...common}><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>;
  if (name === "flask") return <svg {...common}><path d="M9 3h6m-5 0v6l-5.2 8.7A2.2 2.2 0 0 0 6.7 21h10.6a2.2 2.2 0 0 0 1.9-3.3L14 9V3"/><path d="M8.5 15h7"/></svg>;
  if (name === "database") return <svg {...common}><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>;
  if (name === "refresh") return <svg {...common}><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.5-2L20 12M4 12l2.9 5a7 7 0 0 0 11.5-2"/></svg>;
  if (name === "arrow") return <svg {...common}><path d="M7 17 17 7M7 7h10v10"/></svg>;
  if (name === "pulse") return <svg {...common}><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>;
  if (name === "shield") return <svg {...common}><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>;
  return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/></svg>;
}

function Sparkline({ candles, positive }: { candles: Candle[]; positive: boolean }) {
  const values = candles.slice(-28).map((candle) => candle.close);
  if (!values.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const points = values.map((value, index) => `${(index / Math.max(values.length - 1, 1)) * 100},${28 - ((value - min) / (max - min || 1)) * 24}`).join(" ");
  return <svg className="sparkline" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points={points} fill="none" stroke={positive ? "#38d9a9" : "#ff7187"} strokeWidth="1.7" vectorEffect="non-scaling-stroke"/></svg>;
}

function PriceChart({ candles, forecast, interval }: { candles: Candle[]; forecast: Forecast | null; interval: Interval }) {
  const width = 900;
  const height = 348;
  const pad = { top: 20, right: 74, bottom: 31, left: 9 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const visible = candles.slice(-72);
  if (!visible.length) return <div className="chart-empty">Waiting for market data</div>;
  const horizon = forecast?.fan.at(-1);
  const dataMin = Math.min(...visible.map((candle) => candle.low), horizon?.p10 ?? Infinity);
  const dataMax = Math.max(...visible.map((candle) => candle.high), horizon?.p90 ?? -Infinity);
  const padding = (dataMax - dataMin) * 0.12 || dataMax * 0.001;
  const min = dataMin - padding;
  const max = dataMax + padding;
  const y = (price: number) => pad.top + ((max - price) / (max - min)) * plotH;
  const step = plotW / (visible.length + (forecast ? 18 : 0));
  const x = (index: number) => pad.left + index * step + step / 2;
  const candleWidth = Math.max(3, Math.min(8, step * 0.58));
  const ticks = Array.from({ length: 5 }, (_, index) => max - ((max - min) * index) / 4);
  const forecastX = x(visible.length - 1) + candleWidth;
  const fanPoints = forecast?.fan ?? [];
  const band = (lower: "p10" | "p25", upper: "p90" | "p75") => {
    if (!fanPoints.length) return "";
    const right = fanPoints.map((point, index) => `${forecastX + (index + 1) * step * 2},${y(point[upper])}`);
    const left = [...fanPoints].reverse().map((point, reverseIndex) => {
      const index = fanPoints.length - 1 - reverseIndex;
      return `${forecastX + (index + 1) * step * 2},${y(point[lower])}`;
    });
    return [...right, ...left].join(" ");
  };
  const median = fanPoints.map((point, index) => `${forecastX + (index + 1) * step * 2},${y(point.p50)}`).join(" ");

  return (
    <svg className="price-chart" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label={`${visible.length} ${interval} candlesticks with historical bootstrap forecast`}>
      <defs><linearGradient id="forecast-wide" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#95a6ff" stopOpacity=".17"/><stop offset="100%" stopColor="#95a6ff" stopOpacity=".015"/></linearGradient><linearGradient id="forecast-core" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#95a6ff" stopOpacity=".23"/><stop offset="100%" stopColor="#95a6ff" stopOpacity=".06"/></linearGradient></defs>
      {ticks.map((tick, index) => <g key={index}><line x1={pad.left} x2={width - pad.right + 4} y1={y(tick)} y2={y(tick)} stroke="#222b3b" strokeDasharray="3 5"/><text x={width - pad.right + 12} y={y(tick) + 4} fill="#8590a2" fontSize="10" fontFamily="monospace">{formatPrice(tick)}</text></g>)}
      {forecast && fanPoints.length > 0 && <><polygon points={band("p10", "p90")} fill="url(#forecast-wide)"/><polygon points={band("p25", "p75")} fill="url(#forecast-core)"/><line x1={forecastX} x2={forecastX} y1={pad.top} y2={height - pad.bottom} stroke="#6674a0" strokeDasharray="3 5"/><polyline points={median} fill="none" stroke="#a5b4fc" strokeWidth="2" strokeDasharray="5 4" strokeLinejoin="round"/></>}
      {visible.map((candle, index) => {
        const isUp = candle.close >= candle.open;
        const color = isUp ? "#38d9a9" : "#ff7187";
        const top = y(Math.max(candle.open, candle.close));
        const bottom = y(Math.min(candle.open, candle.close));
        return <g key={candle.time}><line x1={x(index)} x2={x(index)} y1={y(candle.high)} y2={y(candle.low)} stroke={color} strokeWidth="1.2"/><rect x={x(index) - candleWidth / 2} y={top} width={candleWidth} height={Math.max(1, bottom - top)} rx=".7" fill={color}/></g>;
      })}
      {visible.length > 1 && <><line x1={pad.left} x2={width - pad.right} y1={y(visible[0].close)} y2={y(visible[0].close)} stroke="#596273" strokeDasharray="2 5"/><rect x={width - pad.right + 7} y={y(visible.at(-1)!.close) - 11} width="66" height="21" rx="4" fill="#273042"/><text x={width - pad.right + 40} y={y(visible.at(-1)!.close) + 3} textAnchor="middle" fill="#f3f5fa" fontSize="10" fontFamily="monospace">{formatPrice(visible.at(-1)!.close)}</text></>}
      {[0, 1, 2, 3].map((index) => <text key={index} x={pad.left + (plotW * index) / 3} y={height - 7} fill="#737e91" fontSize="10" fontFamily="monospace">{new Date(visible[Math.min(Math.floor((visible.length - 1) * index / 3), visible.length - 1)].time).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" })} UTC</text>)}
      {forecast && fanPoints.length > 0 && <text x={forecastX + step * 2} y={height - 7} fill="#9ca9d4" fontSize="10" fontFamily="monospace">SIMULATED</text>}
    </svg>
  );
}

function MiniBars({ values }: { values: number[] }) {
  const max = Math.max(...values, 1);
  return <div className="mini-bars" aria-hidden="true">{values.map((value, index) => <span key={index} style={{ height: `${Math.max(12, (value / max) * 100)}%`, opacity: 0.46 + (index / values.length) * 0.5 }} />)}</div>;
}

export default function Home() {
  const [asset, setAsset] = useState<Asset>("BTC");
  const [interval, setInterval] = useState<Interval>("15m");
  const [horizon, setHorizon] = useState(15);
  const [market, setMarket] = useState<MarketData | null>(null);
  const [timeframes, setTimeframes] = useState<Partial<Record<Interval, MarketData>>>({});
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [clock, setClock] = useState(new Date());
  const workerRef = useRef<Worker | null>(null);
  const requestId = useRef(0);
  const active = useRef(true);

  useEffect(() => {
    active.current = true;
    const worker = new Worker("/quantum-worker.js");
    workerRef.current = worker;
    worker.onmessage = (event: MessageEvent<AnalysisWorkerReply>) => {
      if (event.data.id !== requestId.current || !active.current) return;
      setCalculating(false);
      if (event.data.error) setError(event.data.error);
      else setForecast(event.data.result ?? null);
    };
    worker.onerror = () => {
      if (active.current) { setCalculating(false); setError("The local research worker could not complete this analysis."); }
    };
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => { active.current = false; worker.terminate(); workerRef.current = null; window.clearInterval(timer); };
  }, []);

  const runAnalysis = useCallback((candles: Candle[], steps: number) => {
    if (!workerRef.current || candles.length < 60) return;
    const id = ++requestId.current;
    setCalculating(true);
    setError("");
    workerRef.current.postMessage({ id, candles, simulations: 100_000, horizonSteps: steps });
  }, []);

  const refresh = useCallback(async (manual = false) => {
    setLoading(true);
    setRefreshing(manual);
    setError("");
    try {
      const selectedIntervals = [...new Set([interval, "5m" as Interval, "1h" as Interval])];
      const responses = await Promise.all(selectedIntervals.map(async (item) => {
        const response = await fetch(`/api/market?asset=${asset}&interval=${item}`, { cache: "no-store" });
        if (!response.ok) {
          const message = await response.json().catch(() => ({}));
          throw new Error(message.error || `Market request failed (${response.status})`);
        }
        return (await response.json()) as MarketData;
      }));
      if (!active.current) return;
      const byInterval = Object.fromEntries(responses.map((item) => [item.interval, item])) as Partial<Record<Interval, MarketData>>;
      const selected = byInterval[interval];
      if (!selected) throw new Error("Market provider returned an incomplete response");
      setTimeframes(byInterval);
      setMarket(selected);
    } catch (caught) {
      if (active.current) setError(caught instanceof Error ? caught.message : "Market data could not be loaded.");
    } finally {
      if (active.current) { setLoading(false); setRefreshing(false); }
    }
  }, [asset, interval]);

  useEffect(() => { void refresh(); }, [refresh]);
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) void refresh();
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [refresh]);
  useEffect(() => {
    if (market) runAnalysis(market.candles, horizon);
  }, [market, horizon, runAnalysis]);

  const indicators = forecast?.indicators;
  const chartCandles = market?.candles ?? [];
  const spot = chartCandles.at(-1)?.close ?? 0;
  const isArchive = market?.source === "archive";
  const updateTime = useMemo(() => market?.fetchedAt ? new Date(market.fetchedAt).toLocaleTimeString("en-GB", { timeZone: "UTC" }) : "—", [market?.fetchedAt]);

  return (
    <div className="terminal-shell">
      <aside className="sidebar">
        <a href="#overview" className="brand-mark" aria-label="Quantum Market Engine home"><span className="brand-glyph"><i/><i/><i/><i/></span><span className="brand-text">Q<span>·</span>ME</span></a>
        <div className="sidebar-divider"/>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item active" href="#overview"><Icon name="grid"/><span>Overview</span><b>01</b></a>
          <a className="nav-item" href="#market"><Icon name="chart"/><span>Market data</span></a>
          <a className="nav-item" href="#timeframes"><Icon name="layers"/><span>Timeframes</span></a>
          <a className="nav-item" href="#simulation"><Icon name="flask"/><span>Simulation lab</span></a>
        </nav>
        <div className="nav-caption models-caption">RESEARCH</div>
        <nav className="side-nav"><a className="nav-item" href="#methodology"><Icon name="database"/><span>Methodology</span></a></nav>
        <div className="sidebar-spacer"/>
        <div className="sidebar-status"><span className="status-dot"/><div><strong>LOCAL ANALYSIS</strong><span>No orders · No accounts</span></div></div>
        <div className="sidebar-version">QME / RESEARCH BUILD 01.0</div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar"><div className="breadcrumb"><span>RESEARCH TERMINAL</span><span className="crumb-slash">/</span><strong>MARKET OVERVIEW</strong></div><div className="topbar-right"><span className="utc-clock">UTC <b>{clock.toLocaleTimeString("en-GB", { timeZone: "UTC" })}</b></span><span className={`provider-badge ${isArchive ? "archive" : ""}`}><i/>{isArchive ? "ARCHIVE" : market ? "BINANCE SPOT" : "CONNECTING"}</span><button className={`icon-button ${refreshing ? "spinning" : ""}`} onClick={() => void refresh(true)} aria-label="Refresh market data" title="Refresh market data"><Icon name="refresh"/></button></div></header>

        <section className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line"/>QUANTITATIVE RESEARCH TERMINAL</div><h1>Market <span>overview</span></h1><p>Price behaviour, historical analogues &amp; probabilistic scenarios.</p></div><div className="data-stamp"><span>LAST DATA UPDATE</span><strong>{updateTime} <small>UTC</small></strong><span className="stamp-source">{isArchive ? "ARCHIVED SAMPLE" : "PUBLIC EXCHANGE FEED"}</span></div></section>

        <section className="instrument-bar" id="market" aria-label="Market instrument controls"><div className="instrument-label"><span>INSTRUMENT</span><b>SPOT / USDT</b></div><div className="asset-switch" role="group" aria-label="Select asset">{ASSETS.map((item) => <button key={item} className={asset === item ? "selected" : ""} onClick={() => setAsset(item)}>{item}<small>/USDT</small></button>)}</div><div className="instrument-separator"/><div className="timeframe-control"><span>INTERVAL</span><div>{INTERVALS.map((item) => <button key={item} className={interval === item ? "selected" : ""} onClick={() => setInterval(item)}>{item}</button>)}</div></div><button className="refresh-button" onClick={() => void refresh(true)} disabled={loading}><Icon name="refresh" size={15}/><span>{loading ? "Loading" : "Refresh"}</span></button></section>

        {error && <div className="error-banner" role="status"><Icon name="pulse" size={16}/><span>{error}</span><button onClick={() => void refresh(true)}>Retry</button></div>}
        {isArchive && <div className="archive-banner"><span className="archive-mark">i</span><span>Live exchange feed unavailable. Showing <strong>historical archive data</strong> from {market?.archivedAt ? new Date(market.archivedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC" : "an archived sample"}. These values are not live.</span></div>}

        <section className="metric-grid" aria-label="Market snapshot"><article className="metric-card price-metric"><div className="metric-top"><span>LAST TRADED PRICE</span><span className="metric-icon"><Icon name="chart" size={15}/></span></div><div className="metric-value">{loading && !market ? <span className="skeleton skeleton-price"/> : formatPrice(spot)} <span className="price-pair">{asset}/USDT</span></div><div className={`metric-foot ${market?.change24h != null && market.change24h < 0 ? "negative" : "positive"}`}><span className="change-pill">{market?.change24h == null ? "—" : signed(market.change24h)}</span><span>24h change</span><Sparkline candles={chartCandles} positive={(market?.change24h ?? 0) >= 0}/></div></article>
          <article className="metric-card"><div className="metric-top"><span>24H QUOTE VOLUME</span><span className="metric-icon"><Icon name="database" size={15}/></span></div><div className="metric-value">{market?.quoteVolume24h == null ? "—" : `$${formatCompact(market.quoteVolume24h)}`}</div><div className="metric-foot neutral"><span className="subtle-dot"/> {market?.quoteVolume24h == null ? "Not available from archive" : "Spot market · USDT"}<MiniBars values={[38, 54, 45, 70, 57, 78, 52, 88, 68, 91, 71, 100]}/></div></article>
          <article className="metric-card"><div className="metric-top"><span>REALIZED VOLATILITY</span><span className="metric-icon"><Icon name="pulse" size={15}/></span></div><div className="metric-value">{indicators ? <>{indicators.recentVolatilityPercent.toFixed(2)}<span className="unit">%</span></> : "—"}</div><div className="metric-foot neutral"><span className={`volatility-tag ${indicators?.volatilityRegime ?? ""}`}>{indicators?.volatilityRegime === "expanding" ? "EXPANDING" : indicators?.volatilityRegime === "contracting" ? "CONTRACTING" : indicators?.volatilityRegime === "stable" ? "STABLE" : "—"}</span><span>σ · {horizon} bars</span></div></article>
          <article className="metric-card"><div className="metric-top"><span>ORDER BOOK SPREAD</span><span className="metric-icon"><Icon name="layers" size={15}/></span></div><div className="metric-value">{market?.spreadBps == null ? "—" : <>{market.spreadBps.toFixed(2)}<span className="unit"> bps</span></>}</div><div className="metric-foot neutral"><span className="spread-chip">BID / ASK</span><span>{market?.spreadBps == null ? "Live quote unavailable" : "Top of book"}</span></div></article>
        </section>

        <section className="dashboard-grid">
          <article className="panel chart-panel"><div className="panel-heading"><div><div className="section-kicker">PRICE ACTION <span>·</span> {asset}/USDT</div><h2>Spot market <span className="live-label"><i/>{isArchive ? "ARCHIVE" : "OHLC"}</span></h2></div><div className="chart-legend"><span><i className="legend-candle"/>Candles</span><span><i className="legend-fan"/>Bootstrap range</span><span>90% / 50%</span></div></div><div className="chart-price-row"><strong>{formatPrice(spot)}</strong><span className={(market?.change24h ?? 0) >= 0 ? "positive" : "negative"}>{signed(market?.change24h ?? null)}</span><span>·</span><span>{interval} candles · UTC</span></div><div className="chart-wrap">{loading && !market ? <div className="chart-loading"><span className="loading-ring"/>Fetching exchange candles</div> : <PriceChart candles={chartCandles} forecast={forecast} interval={interval}/>}</div><div className="chart-foot"><span><i className="feed-dot"/>SOURCE <b>{isArchive ? "LOCAL ARCHIVE" : "BINANCE PUBLIC API"}</b></span><span>{chartCandles.length.toLocaleString()} candles loaded</span><span>All times UTC</span></div></article>

          <article className="panel forecast-panel" id="simulation"><div className="panel-heading"><div><div className="section-kicker">ENSEMBLE SIMULATION <span>·</span> RESEARCH ONLY</div><h2>Scenario distribution</h2></div><span className="simulation-icon"><Icon name="flask" size={16}/></span></div><div className="scenario-head"><div className="scenario-big">{forecast ? `${forecast.upShare.toFixed(1)}%` : "—"}<span>up frequency</span></div><div className="scenario-sep"/><div className="scenario-big secondary-scenario">{forecast ? `${forecast.downShare.toFixed(1)}%` : "—"}<span>down frequency</span></div></div><div className="probability-track"><span style={{ width: `${forecast?.upShare ?? 50}%` }}/></div><div className="track-labels"><span>LOWER CLOSE</span><span>HIGHER CLOSE</span></div><div className="forecast-table"><div className="forecast-row forecast-header"><span>SCENARIO</span><span>PRICE</span><span>FROM SPOT</span></div><div className="forecast-row"><span><i className="range-dot low-dot"/>5th percentile</span><strong>{forecast ? formatPrice(forecast.low90) : "—"}</strong><span className="negative">{forecast ? signed((forecast.low90 / spot - 1) * 100) : "—"}</span></div><div className="forecast-row median-row"><span><i className="range-dot median-dot"/>Median scenario</span><strong>{forecast ? formatPrice(forecast.median) : "—"}</strong><span className={forecast && forecast.median >= spot ? "positive" : "negative"}>{forecast ? signed((forecast.median / spot - 1) * 100) : "—"}</span></div><div className="forecast-row"><span><i className="range-dot high-dot"/>95th percentile</span><strong>{forecast ? formatPrice(forecast.high90) : "—"}</strong><span className="positive">{forecast ? signed((forecast.high90 / spot - 1) * 100) : "—"}</span></div></div><div className="scenario-controls"><label htmlFor="horizon-select">SIMULATION HORIZON</label><select id="horizon-select" value={horizon} onChange={(event) => setHorizon(Number(event.target.value))}><option value={5}>5 candles</option><option value={15}>15 candles</option><option value={30}>30 candles</option><option value={60}>60 candles</option></select></div><div className="simulation-foot"><span className={calculating ? "calc-pulse" : ""}><i/>{calculating ? "COMPUTING" : "BOOTSTRAP"}</span><span>{forecast ? `${(forecast.simulationCount / 1000).toFixed(0)}K paths` : "—"}</span><span>{forecast ? `${forecast.horizonSteps} steps` : "—"}</span></div></article>
        </section>

        <section className="lower-grid"><article className="panel timeframe-panel" id="timeframes"><div className="panel-heading compact-heading"><div><div className="section-kicker">MULTI-TIMEFRAME ANALYSIS</div><h2>Trend structure <span className="small-muted">· {asset}/USDT</span></h2></div><span className="small-muted">EMA crossover</span></div><div className="timeframe-table"><div className="tf-row tf-head"><span>INTERVAL</span><span>LAST CLOSE</span><span>EMA 20 / 50</span><span>STRUCTURE</span><span>24H CHANGE</span></div>{["5m", "15m", "1h"].map((key) => { const item = timeframes[key as Interval]; const closes = item?.candles.map((candle) => candle.close) ?? []; const ema = (values: number[], period: number) => { if (!values.length) return 0; const alpha = 2 / (period + 1); return values.reduce((value, point) => value + (point - value) * alpha, values[0]); }; const ema20 = ema(closes.slice(-Math.min(20, closes.length)), 20); const ema50 = ema(closes.slice(-Math.min(50, closes.length)), 50); const bullish = ema20 >= ema50; return <div className="tf-row" key={key}><span className="tf-name">{key}<small>{key === "5m" ? "INTRADAY" : key === "15m" ? "SHORT TERM" : "SWING"}</small></span><strong>{item ? formatPrice(item.candles.at(-1)?.close ?? 0) : "—"}</strong><span className="ema-values">{item ? `${formatPrice(ema20)} / ${formatPrice(ema50)}` : "—"}</span><span className={`structure ${item ? (bullish ? "bullish" : "bearish") : "unavailable"}`}><i/>{item ? bullish ? "EMA 20 ABOVE" : "EMA 20 BELOW" : "UNAVAILABLE"}</span><span className={(item?.change24h ?? 0) >= 0 ? "positive" : "negative"}>{signed(item?.change24h ?? null)}</span></div>; })}</div><div className="panel-footnote"><Icon name="layers" size={14}/>Trend structure uses exponential moving averages calculated from each interval&apos;s OHLC closes.</div></article>

          <article className="panel indicators-panel"><div className="panel-heading compact-heading"><div><div className="section-kicker">COMPUTED FROM OHLC</div><h2>Technical indicators</h2></div><span className="indicator-period">{interval}</span></div><div className="indicator-list"><div className="indicator-row"><span>RSI <small>14</small></span><div className="rsi-scale"><i/><b style={{ left: `${Math.max(3, Math.min(97, indicators?.rsi ?? 50))}%` }}/></div><strong>{indicators ? indicators.rsi.toFixed(1) : "—"}</strong></div><div className="indicator-row"><span>MACD <small>12·26·9</small></span><div className={`macd-meter ${(indicators?.macd.histogram ?? 0) >= 0 ? "positive-meter" : "negative-meter"}`}><i style={{ width: `${indicators ? Math.max(8, Math.min(100, Math.abs(indicators.macd.histogram / (spot || 1)) * 15000)) : 0}%` }}/></div><strong className={(indicators?.macd.histogram ?? 0) >= 0 ? "positive" : "negative"}>{indicators ? indicators.macd.histogram.toFixed(2) : "—"}</strong></div><div className="indicator-row"><span>EMA <small>20</small></span><div className="indicator-spark"><span style={{ width: `${indicators ? Math.max(8, Math.min(92, (indicators.ema20 / spot) * 65)) : 0}%` }}/></div><strong>{indicators ? formatPrice(indicators.ema20) : "—"}</strong></div><div className="indicator-row"><span>EMA <small>50</small></span><div className="indicator-spark alt-spark"><span style={{ width: `${indicators ? Math.max(8, Math.min(92, (indicators.ema50 / spot) * 65)) : 0}%` }}/></div><strong>{indicators ? formatPrice(indicators.ema50) : "—"}</strong></div><div className="indicator-row"><span>DIR. ENTROPY</span><div className="entropy-track"><i style={{ width: `${(indicators?.directionEntropy ?? 0) * 100}%` }}/></div><strong>{indicators ? indicators.directionEntropy.toFixed(2) : "—"}</strong></div></div><div className="panel-footnote"><Icon name="pulse" size={14}/>No indicator is a standalone trading signal.</div></article></section>

        <section className="analog-row"><article className="panel analog-panel"><div className="panel-heading compact-heading"><div><div className="section-kicker">HISTORICAL PATTERN SEARCH</div><h2>Closest analogues <span className="small-muted">· past-only matches</span></h2></div><span className="analog-count">{forecast?.analogs.count ?? 0} MATCHES</span></div><div className="analog-stats"><div><span>SIMILARITY WINDOW</span><strong>20 bars</strong></div><div><span>NON-OVERLAPPING MATCHES</span><strong>{forecast?.analogs.count ?? "—"}</strong></div><div><span>FORWARD UP FREQUENCY</span><strong className={forecast?.analogs.upShare != null ? (forecast.analogs.upShare >= 50 ? "positive" : "negative") : ""}>{forecast?.analogs.upShare != null ? `${forecast.analogs.upShare.toFixed(1)}%` : "—"}</strong></div><div><span>MEAN FORWARD RETURN</span><strong className={(forecast?.analogs.meanForwardPercent ?? 0) >= 0 ? "positive" : "negative"}>{forecast?.analogs.meanForwardPercent != null ? signed(forecast.analogs.meanForwardPercent) : "—"}</strong></div><div><span>NEAREST NORMALIZED RMSE</span><strong>{forecast?.analogs.nearestRmse != null ? forecast.analogs.nearestRmse.toFixed(3) : "—"}</strong></div></div><div className="analogue-note"><span className="note-icon">i</span><span>Past patterns are not independent market evidence and do not predict future outcomes. Historical analogues are searched only before the current window.</span></div></article></section>

        <section className="methodology-panel" id="methodology"><div className="method-icon"><Icon name="shield" size={18}/></div><div className="method-copy"><strong>HOW TO READ THIS TERMINAL</strong><span>100,000 seeded historical block-bootstrap paths, sampled from OHLC returns. Bands show simulated quantiles—not confidence intervals, fair value, or a price target. Frequencies describe this model only; they are not calibrated probabilities of future market events.</span></div><div className="method-chip"><span>METHOD</span><b>{forecast?.method ?? "Historical block bootstrap"}</b></div></section>
        <footer className="terminal-footer"><span>QUANTUM MARKET ENGINE <i>·</i> RESEARCH PROTOTYPE</span><span>NO EXECUTION <i>·</i> NO FINANCIAL ADVICE</span><span>DATA AS OF {updateTime} UTC</span></footer>
      </main>
    </div>
  );
}
