import React from "react";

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
  return (
    <figure className="doc-code">
      {label && <figcaption>{label}</figcaption>}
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
