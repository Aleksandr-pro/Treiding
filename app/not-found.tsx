import Link from "next/link";

export default function NotFound() {
  return <main className="not-found-page"><div className="not-found-code">404 <span>·</span> QME</div><h1>Route not found</h1><p>This terminal route does not exist. Use the workspace navigation to return to a research view.</p><Link className="refresh-button" href="/">Back to overview</Link></main>;
}
