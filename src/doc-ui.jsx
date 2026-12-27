import React, { useState } from "react";

export function H2({ id, num, children }) {
  return (
    <h2 id={id} className="doc-h2">
      <span className="doc-h2-num">{num}</span>
      <span>{children}</span>
    </h2>
  );
}

export function H3({ id, children }) {
  return <h3 id={id} className="doc-h3">{children}</h3>;
}

export function P({ children, lead = false }) {
  return <p className={`doc-p ${lead ? "is-lead" : ""}`}>{children}</p>;
}

export function Badge({ tone = "muted", children }) {
  return <span className={`doc-badge is-${tone}`}>{children}</span>;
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
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    };
    const legacyCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;left:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      document.body.removeChild(ta);
      return ok;
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done, () => { if (legacyCopy()) done(); });
    } else if (legacyCopy()) {
      done();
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

export function Steps({ items }) {
  return (
    <ol className="doc-steps">
      {items.map((item, idx) => (
        <li key={idx}>
          <span className="doc-step-idx">{String(idx + 1).padStart(2, "0")}</span>
          <div className="doc-step-body">
            <b>{item.title}</b>
            {item.desc && <p>{item.desc}</p>}
            {item.code && <Code label={item.label || "SHELL"}>{item.code}</Code>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DocTabs({ tabs }) {
  const [active, setActive] = useState(0);
  const current = tabs[active] || tabs[0];
  return (
    <div className="doc-tabs">
      <div className="doc-tab-bar" role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            aria-selected={active === i}
            className={`doc-tab-btn ${active === i ? "is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="doc-tab-panel" role="tabpanel">
        {current.content}
      </div>
    </div>
  );
}

export function Cards({ items, cols = 2 }) {
  return (
    <div className={`doc-cards cols-${cols}`}>
      {items.map((it) => (
        <div className="doc-card" key={it.title}>
          <div className="doc-card-head">
            <b>{it.title}</b>
            {it.badge}
          </div>
          <p>{it.desc}</p>
          {it.meta && <small>{it.meta}</small>}
        </div>
      ))}
    </div>
  );
}

export function LinkBar({ label, links }) {
  return (
    <div className="doc-link-bar">
      <span>{label}</span>
      <div>
        {links.map(([text, href]) => (
          <a key={href} href={href} target="_blank" rel="noreferrer">
            {text} ↗
          </a>
        ))}
      </div>
    </div>
  );
}

export function PrevNext({ prev, next, onSelect, lang }) {
  return (
    <nav className="doc-prevnext" aria-label={lang === "zh" ? "章节翻页" : "Chapter navigation"}>
      {prev ? (
        <a href={`#${prev.id}`} className="doc-pn-card is-prev" onClick={(e) => { e.preventDefault(); onSelect(prev.id); }}>
          <small>← {lang === "zh" ? "上一章" : "Previous"}</small>
          <b>{prev.num} {lang === "zh" ? prev.zh : prev.en}</b>
        </a>
      ) : <span />}
      {next ? (
        <a href={`#${next.id}`} className="doc-pn-card is-next" onClick={(e) => { e.preventDefault(); onSelect(next.id); }}>
          <small>{lang === "zh" ? "下一章" : "Next"} →</small>
          <b>{next.num} {lang === "zh" ? next.zh : next.en}</b>
        </a>
      ) : <span />}
    </nav>
  );
}
