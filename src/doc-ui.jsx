import React, { useState } from "react";

export function H2({ id, num, children }) {
  return (
    <h2 id={id} className="doc-h2">
      <span className="doc-h2-num">{num}</span>
      {children}
    </h2>
  );
}
export function H3({ children }) {
  return <h3 className="doc-h3">{children}</h3>;
}
export function P({ children }) {
  return <p className="doc-p">{children}</p>;
}
export function Table({ head, rows, small }) {
  return (
    <div className={`doc-table ${small ? "is-small" : ""}`} role="region" aria-label={head.join(", ")} tabIndex={0}>
      <table>
        <thead>
          <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function Code({ children, label }) {
  const [copied, setCopied] = useState(false);
  const copyCode = async () => {
    const text = typeof children === "string" ? children : String(children ?? "");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 非安全上下文或无剪贴板权限时静默忽略 */
    }
  };
  return (
    <figure className="doc-code">
      <figcaption>
        <span>{label || "CODE"}</span>
        <button type="button" className={`doc-copy ${copied ? "is-copied" : ""}`} onClick={copyCode} aria-label="Copy code">
          {copied ? "COPIED" : "COPY"}
        </button>
      </figcaption>
      <pre><code>{children}</code></pre>
    </figure>
  );
}
export function Note({ title, children, tone = "plain" }) {
  return (
    <aside className={`doc-note ${tone}`}>
      {title && <b>{title}</b>}
      <div>{children}</div>
    </aside>
  );
}
