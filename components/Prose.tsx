import React from "react";

/**
 * Простой рендерер контента уроков.
 * Формат: "## " — заголовок, "- " — список, "1. " — нумерованный список,
 * пустая строка — новый абзац, **жирный** — <strong>.
 */
export default function Prose({ content }: { content: string }) {
  const blocks = content.split(/\n\n+/);
  const out: React.ReactNode[] = [];

  blocks.forEach((block, i) => {
    const lines = block.split("\n");

    if (block.startsWith("## ")) {
      out.push(<h3 key={i}>{block.slice(3)}</h3>);
      return;
    }

    const isUl = lines.every((l) => l.startsWith("- "));
    const isOl = lines.every((l) => /^\d+\.\s/.test(l));

    if (isUl) {
      out.push(
        <ul key={i}>
          {lines.map((l, j) => (
            <li key={j}>{fmt(l.slice(2))}</li>
          ))}
        </ul>
      );
      return;
    }

    if (isOl) {
      out.push(
        <ol key={i}>
          {lines.map((l, j) => (
            <li key={j}>{fmt(l.replace(/^\d+\.\s/, ""))}</li>
          ))}
        </ol>
      );
      return;
    }

    out.push(<p key={i}>{fmt(block)}</p>);
  });

  return <div className="prose">{out}</div>;
}

function fmt(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <strong key={i}>{p.slice(2, -2)}</strong>
    ) : (
      <React.Fragment key={i}>{p}</React.Fragment>
    )
  );
}
