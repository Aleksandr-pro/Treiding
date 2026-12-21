"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [
  { id: "overview", label: "Overview", href: "/", icon: "grid" },
  { id: "markets", label: "Markets", href: "/markets", icon: "chart" },
  { id: "research", label: "Research", href: "/research", icon: "layers" },
  { id: "simulation", label: "Simulation lab", href: "/simulation", icon: "flask" },
  { id: "methodology", label: "Methodology", href: "/methodology", icon: "database" },
] as const;

function Icon({ name, size = 17 }: { name: string; size?: number }) {
  const props = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "grid") return <svg {...props}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
  if (name === "chart") return <svg {...props}><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 6-7"/></svg>;
  if (name === "layers") return <svg {...props}><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>;
  if (name === "flask") return <svg {...props}><path d="M9 3h6m-5 0v6l-5.2 8.7A2.2 2.2 0 0 0 6.7 21h10.6a2.2 2.2 0 0 0 1.9-3.3L14 9V3"/><path d="M8.5 15h7"/></svg>;
  if (name === "database") return <svg {...props}><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>;
  return <svg {...props}><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.5-2L20 12M4 12l2.9 5a7 7 0 0 0 11.5-2"/></svg>;
}

type Props = {
  active: (typeof NAV)[number]["id"];
  children: React.ReactNode;
  source?: "binance" | "archive" | "unknown";
  updatedAt?: string;
  onRefresh?: () => void;
  refreshing?: boolean;
};

export default function TerminalShell({ children, active, source = "unknown", updatedAt, onRefresh, refreshing = false }: Props) {
  const [clock, setClock] = useState(new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="terminal-shell">
      <aside className="sidebar">
        <Link href="/" className="brand-mark" aria-label="Quantum Market Engine home"><span className="brand-glyph"><i/><i/><i/><i/></span><span className="brand-text">Q<span>·</span>ME</span></Link>
        <div className="sidebar-divider"/>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {NAV.map((item) => <Link key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} href={item.href} aria-current={active === item.id ? "page" : undefined}><Icon name={item.icon}/><span>{item.label}</span>{active === item.id && <b>●</b>}</Link>)}
        </nav>
        <div className="sidebar-spacer"/>
        <div className="sidebar-status"><span className="status-dot"/><div><strong>RESEARCH ONLY</strong><span>No orders · No accounts</span></div></div>
        <div className="sidebar-version">QME / RESEARCH BUILD 01.0</div>
      </aside>
      <main className="main-content">
        <header className="topbar"><div className="breadcrumb"><span>QUANTUM MARKET ENGINE</span><span className="crumb-slash">/</span><strong>{NAV.find((item) => item.id === active)?.label.toUpperCase()}</strong></div><div className="topbar-right"><span className="utc-clock">UTC <b>{clock.toLocaleTimeString("en-GB", { timeZone: "UTC" })}</b></span><span className={`provider-badge ${source === "archive" ? "archive" : source === "unknown" ? "unknown" : ""}`}><i/>{source === "archive" ? "ARCHIVE DATA" : source === "binance" ? "BINANCE SPOT" : "RESEARCH MODE"}</span>{onRefresh && <button className={`icon-button ${refreshing ? "spinning" : ""}`} onClick={onRefresh} aria-label="Refresh data" title="Refresh data"><Icon name="refresh" size={16}/></button>}</div></header>
        {children}
        <footer className="terminal-footer"><span>QUANTUM MARKET ENGINE <i>·</i> RESEARCH PROTOTYPE</span><span>NO EXECUTION <i>·</i> NO FINANCIAL ADVICE</span><span>{updatedAt ? `DATA AS OF ${updatedAt} UTC` : "HISTORICAL DATA · UTC"}</span></footer>
      </main>
    </div>
  );
}
