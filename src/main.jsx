import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDownRight, ArrowUpRight, Check, Github } from "lucide-react";
import "./style.css";

import { copy } from "./copy.jsx";
import ArchDiagram from "./arch.jsx";
import { SiteHeader } from "./site-header.jsx";
import { SiteFooter } from "./site-footer.jsx";
import { useLang } from "./lang.js";

function ZebraMark() {
  return <span className="zebra-mark" aria-hidden="true"/>;
}
function SectionLabel({ children, light = false }) {
  return <div className={`section-label ${light ? "on-dark" : ""}`}><span className="label-dot"/>{children}</div>;
}

function App() {
  const [lang, toggleLang] = useLang();
  const t = copy[lang];
  useEffect(() => {
    const zh = lang === "zh";
    document.documentElement.lang = zh ? "zh-CN" : "en";
    document.title = zh ? "ZebraOps — 黑白分明 运维有道" : "ZebraOps — Distinctive Clarity, Masterful Operations";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", zh
      ? "ZebraOps — AI-Native Intelligent Operations Platform. 黑白分明 运维有道"
      : "ZebraOps — AI-Native Intelligent Operations Platform. Distinctive Clarity, Masterful Operations.");
  }, [lang]);
  // 从品牌页/文档页带 hash 进入首页时，浏览器会在 React 渲染前尝试定位而落空，这里补一次
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (!id) return;
    const raf = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(raf);
  }, []);
  const scrollTo = id => { const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); };
  return <div className={lang === "zh" ? "app lang-zh" : "app lang-en"} id="top">
    <SiteHeader lang={lang} onToggleLang={toggleLang} home />

    <main>
      <section className="hero dark-section" id="hero">
        <div className="hero-grid-bg"/>
        <div className="hero-content page-width">
          <div className="hero-copy">
            <SectionLabel light>{t.heroTag}</SectionLabel>
            <h1>{t.heroTitle}</h1>
            <p className="hero-desc">{t.heroDesc}</p>
            <div className="hero-buttons">
              <a className="button button-white" href="/docs.html">{t.primary}<ArrowUpRight size={16}/></a>
              <button className="button button-ghost" onClick={()=>scrollTo("screens")}>{t.secondary}<ArrowDownRight size={16}/></button>
            </div>
            <div className="hero-meta"><span><i/> {t.heroMeta}</span><span className="hero-meta-num">{t.heroSource}</span></div>
          </div>
          <figure className="hero-arch">
            <div className="hero-arch-head"><span>{t.archLabel}</span><span>{t.archMeta}</span></div>
            <ArchDiagram lang={lang}/>
            <figcaption><span>{t.archCaption}</span><span>SELF-HOSTED</span></figcaption>
          </figure>
        </div>
        <div className="hero-bottom page-width">
          {t.metrics.map((m)=><div className="hero-metric" key={m[1]}><div><b>{m[0]}</b><small>{m[1]}</small></div></div>)}
        </div>
      </section>

      <section className="capabilities section-light" id="capabilities">
        <div className="page-width">
          <div className="cap-head">
            <h2>{t.capabilityTitle}</h2>
            <p>{t.capabilityDesc}</p>
          </div>
          <div className="cap-index">
            {t.features.map((f)=><div className="cap-row" key={f[0]}>
              <span className="cap-num">{f[0]}</span>
              <div className="cap-row-main"><h3>{f[1]}</h3><p>{f[2]}</p></div>
              <span className="cap-en">{f[3]}</span>
            </div>)}
          </div>
        </div>
      </section>

      <section className="screens section-light" id="screens">
        <div className="page-width">
          <div className="screens-head">
            <h2>{t.screensTitle}</h2>
            <p>{t.screensDesc}</p>
          </div>
          <div className="shot-grid">
            {t.screens.map(([title, desc, src], i)=><figure className={`ui-shot ${i===0?"ui-shot-lead":""}`} key={title}>
              <picture>
                <source srcSet={src.replace(/\.jpg$/, ".webp")} type="image/webp"/>
                <img src={src} alt={title} width={2400} height={1505} loading="lazy" decoding="async"/>
              </picture>
              <figcaption><b>{title}</b><span>{desc}</span></figcaption>
            </figure>)}
          </div>
        </div>
      </section>

      <section className="how dark-section" id="how">
        <div className="page-width how-intro">
          <div className="ai-copy">
            <h2>{t.aiTitle}</h2><p>{t.aiDesc}</p>
            <ul>{t.aiPoints.map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul>
          </div>
        </div>
        <div className="page-width how-flow">
          <div className="how-flow-head">
            <div><span className="how-kicker">{t.architectureEyebrow}</span><h3>{t.architectureTitle}</h3></div>
            <p>{t.architectureDesc}</p>
          </div>
          <div className="flow-line flow-line-dark">
            {t.stages.map((s)=>{const Icon=s[4];return <div className="flow-step" key={s[0]}>
              <div className="flow-top"><span>{s[0]}</span><div className="flow-icon"><Icon size={20} strokeWidth={1.5}/></div></div>
              <small>{s[1]}</small><h3>{s[2]}</h3><p>{s[3]}</p>
            </div>})}
          </div>
          <div className="how-envs">
            <span className="env-line">{t.useCases.map(u=>u[0]).join("  ·  ")}</span>
          </div>
        </div>
      </section>

      <section className="open-svc section-light" id="opensource">
        <div className="page-width os-layout">
          <div className="os-copy">
            <h2>{t.openSourceTitle}</h2>
            <p>{t.openSourceDesc}</p>
            <div className="os-links">
              {t.openSourceLinks.map(([label, href, icon]) => (
                <a className="button button-ghost" key={label} href={href}
                   {...(/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {icon === "github" ? <Github size={15} strokeWidth={1.9}/> : null}
                  {label}
                  {icon === "github" ? null : <ArrowUpRight size={15}/>}
                </a>
              ))}
            </div>
          </div>
          <div className="os-items">
            {t.openSourceItems.map(([title, desc]) => (
              <div className="os-item" key={title}>
                <div><h3>{title}</h3><p>{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="closing dark-section" id="contact">
        <div className="closing-grid"/>
        <div className="page-width closing-inner">
          <h2>{t.closingTitle}</h2><p>{t.closingDesc}</p>
          <a className="button button-white" href="mailto:iamnumachen@gmail.com">{t.contact}<ArrowUpRight size={16}/></a>
          <a className="closing-mail" href="mailto:iamnumachen@gmail.com">iamnumachen@gmail.com</a>
          <div className="closing-channels">
            {t.contactChannels.map((c) => (
              <div className="closing-channel" key={c.title}>
                <span className="closing-channel-kicker">{c.kicker}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                {c.href
                  ? <a className="closing-channel-link" href={c.href} target="_blank" rel="noopener noreferrer">{c.linkLabel}<ArrowUpRight size={14}/></a>
                  : <span className="closing-channel-meta">{c.meta}</span>}
              </div>
            ))}
          </div>
          <div className="closing-mark"><ZebraMark/></div>
        </div>
      </section>
    </main>

    <SiteFooter lang={lang} home />
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);