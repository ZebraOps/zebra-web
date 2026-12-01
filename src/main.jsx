import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Activity, Bot, BrainCircuit,
  Check, ChevronDown, CircleDot, Cloud, Command, Database, Gauge,
  GitBranch, Layers3, Network, Play, Radar, ShieldCheck,
  Sparkles, Terminal, Workflow, Zap
} from "lucide-react";
import "./style.css";

import { copy } from "./copy.jsx";
import { SiteHeader } from "./site-header.jsx";
import { readLang, saveLang } from "./lang.js";

function ZebraMark() {
  return <span className="zebra-mark" aria-hidden="true"/>;
}
function Logo({ light = false }) {
  return <a className="brand" href="#top" aria-label="ZebraOps home">
    {light
      ? <><span className="brand-mark" aria-hidden="true"/><img className="brand-word" src="/brand/wordmark-on-dark.png" alt="ZebraOps"/></>
      : <img className="brand-logo" src="/brand/logo-on-light.png" alt="ZebraOps"/>}
  </a>;
}
function SectionLabel({ children, light = false }) {
  return <div className={`section-label ${light ? "on-dark" : ""}`}><span className="label-dot"/>{children}</div>;
}
function DashboardMock({ t }) {
  return <div className="dashboard-shell">
    <div className="dash-top">
      <div className="dash-brand"><ZebraMark/> <b>ZebraOps</b><span>/</span><small>OVERVIEW</small></div>
      <div className="dash-live"><i/> LIVE SYSTEM</div>
    </div>
    <div className="dash-body">
      <aside className="dash-side">
        {[Activity, Radar, Network, BrainCircuit, Terminal].map((I, i) => <div className={`side-icon ${i===0?"selected":""}`} key={i}><I size={15}/></div>)}
        <div className="side-bottom"><Command size={15}/></div>
      </aside>
      <div className="dash-content">
        <div className="dash-heading"><div><small>MONITORING / OVERVIEW</small><h3>System Overview</h3></div><span className="range-pill">Last 24 hours <ChevronDown size={12}/></span></div>
        <div className="stat-grid">
          {[["Service health","99.98%","+0.04%"],["Active incidents","03","−12.5%"],["AI insights","128","+18.2%"]].map((s,i)=><div className="stat-card" key={s[0]}><small>{s[0]}</small><strong>{s[1]}</strong><span className={i===1?"muted":"positive"}>{s[2]} <span>vs last period</span></span></div>)}
        </div>
        <div className="dash-lower">
          <div className="chart-card"><div className="chart-head"><b>Infrastructure signals</b><small>LIVE TELEMETRY</small></div><div className="chart-legend"><span><i/>CPU</span><span><i/>MEMORY</span><span><i/>LATENCY</span></div>
            <svg viewBox="0 0 520 145" className="chart" role="img" aria-label="Infrastructure signal line chart">
              {[20,55,90,125].map(y=><line key={y} x1="0" x2="520" y1={y} y2={y} stroke="#292929" strokeDasharray="3 5"/>)}
              <path d="M0 92 C25 86 35 96 55 82 S90 65 112 75 S145 102 165 83 S198 67 218 73 S250 48 275 63 S310 82 330 66 S365 75 385 48 S420 53 440 39 S480 58 520 30" fill="none" stroke="#fdfdfb" strokeWidth="2"/>
              <path d="M0 110 C35 102 45 113 70 104 S110 92 135 99 S175 111 200 96 S240 88 260 96 S300 83 330 91 S365 88 390 77 S430 84 455 70 S495 78 520 64" fill="none" stroke="#777" strokeWidth="1.5"/>
              <path d="M0 123 C45 120 65 126 90 116 S135 119 160 112 S200 121 225 110 S270 114 295 106 S340 116 365 101 S410 108 435 98 S480 104 520 90" fill="none" stroke="#4a4a4a" strokeWidth="1.5"/>
            </svg>
            <div className="chart-axis"><span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span><span>21:00</span></div>
          </div>
          <div className="incident-card"><div className="chart-head"><b>AI incident insights</b><Sparkles size={13}/></div>
            <div className="incident-item"><span className="incident-mark">!</span><div><b>API latency increased</b><small>Production · 2 min ago</small></div><ArrowUpRight size={13}/></div>
            <div className="incident-item"><span className="incident-mark dim">↗</span><div><b>Memory usage anomaly</b><small>Compute · 8 min ago</small></div><ArrowUpRight size={13}/></div>
            <div className="incident-footer"><span/><small>AI correlation completed</small></div>
          </div>
        </div>
      </div>
    </div>
    <div className="dash-foot"><span><i/> All systems operational</span><span>LAST SYNC 2 SECONDS AGO</span></div>
  </div>;
}

function App() {
  const [lang, setLang] = useState(readLang);
  const t = copy[lang];
  const toggleLang = () => setLang(prev => {
    const next = prev === "zh" ? "en" : "zh";
    saveLang(next);
    return next;
  });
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
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="hero-content page-width">
          <div className="hero-copy">
            <SectionLabel light>{t.heroTag}</SectionLabel>
            <h1>{t.heroTitle}</h1>
            <p className="hero-desc">{t.heroDesc}</p>
            <div className="hero-buttons">
              <button className="button button-white" onClick={()=>scrollTo("capabilities")}>{t.primary}<ArrowUpRight size={16}/></button>
              <button className="button button-ghost" onClick={()=>scrollTo("how")}>{t.secondary}<ArrowDownRight size={16}/></button>
            </div>
            <div className="hero-meta"><span><i/> INTELLIGENCE, ENGINEERED.</span><span className="hero-meta-num">01 / 04</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow"/>
            <div className="visual-caption"><span>OPERATIONAL INTELLIGENCE</span><span>FIG. 001</span></div>
            <div className="visual-core">
              <div className="core-ring ring-a"/><div className="core-ring ring-b"/><div className="core-ring ring-c"/>
              <div className="core-center"><ZebraMark/><span>AI</span></div>
              <div className="orbit-node node-a"><Activity size={15}/></div><div className="orbit-node node-b"><Database size={15}/></div><div className="orbit-node node-c"><Network size={15}/></div><div className="orbit-node node-d"><Zap size={15}/></div>
              <div className="orbit-line line-a"/><div className="orbit-line line-b"/>
            </div>
            <div className="visual-bottom"><span>PERCEIVE</span><span>THINK</span><span className="v-active">ACT</span><span>VERIFY</span></div>
          </div>
        </div>
        <div className="hero-bottom page-width">
          {t.metrics.map((m,i)=><div className="hero-metric" key={m[1]}><div><b>{m[0]}</b><small>{m[1]}</small></div><ArrowUpRight size={14}/></div>)}
        </div>
      </section>

      <section className="capabilities section-light" id="capabilities">
        <div className="page-width">
          <div className="section-heading split-heading">
            <div><h2>{t.capabilityTitle}</h2></div>
            <p>{t.capabilityDesc}</p>
          </div>
          <div className="feature-grid">
            {t.features.map((f,i)=>{const Icon=f[5];return <article className="feature-card" key={f[0]}>
              <div className="feature-top"><div className="feature-icon"><Icon size={19} strokeWidth={1.5}/></div></div>
              <h3>{f[1]}</h3><p>{f[2]}</p>
              <div className="feature-foot"><span>{f[3]}</span></div>
            </article>})}
          </div>
        </div>
      </section>

      <section className="how dark-section" id="how">
        <div className="page-width ai-layout">
          <div className="ai-copy">
            <h2>{t.aiTitle}</h2><p>{t.aiDesc}</p>
            <ul>{t.aiPoints.map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul>
          </div>
          <div className="console-wrap">
            <div className="console-top"><div className="console-title"><span className="console-logo"><ZebraMark/></span><div><b>{t.consoleLabel}</b><small>AGENT SESSION / 000184</small></div></div><span className="console-mockup-note">{t.mockupNote}</span><span className="console-status"><i/>{t.consoleStatus}</span></div>
            <div className="console-content">
              <div className="console-user"><span className="prompt-icon"><Terminal size={14}/></span><div><small>YOU ASKED</small><p>{t.consolePrompt}</p></div></div>
              <div className="console-ai"><div className="ai-avatar"><Sparkles size={16}/></div><div className="ai-response"><small>ZEBRA AI <span>· ANALYSIS COMPLETE</span></small><p>{t.consoleAnswer}</p><div className="response-action"><span><CircleDot size={13}/>{t.consoleAction}</span></div></div></div>
              <div className="console-confidence"><span>{t.confidence}</span><div className="confidence-bar"><i/></div><b>94%</b></div>
            </div>
            <div className="console-bottom"><span><i/>{t.ready}</span><button onClick={()=>scrollTo("contact")}>{t.runbook}<ArrowUpRight size={13}/></button></div>
            <div className="console-index">AI / 01</div>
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
            <div className="env-tags">{t.useCases.map((u)=>{const Icon=u[2];return <span className="env-tag" key={u[0]}><Icon size={14} strokeWidth={1.5}/>{u[0]}</span>})}</div>
          </div>
        </div>
      </section>

      <section className="open-svc section-light" id="opensource">
        <div className="page-width os-layout">
          <div className="os-copy">
            <SectionLabel>{t.openSourceEyebrow}</SectionLabel>
            <h2>{t.openSourceTitle}</h2>
            <p>{t.openSourceDesc}</p>
            <div className="os-links">
              {t.openSourceLinks.map(([label, href]) => (
                <a className="button button-ghost" key={label} href={href}>{label}<ArrowUpRight size={15}/></a>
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
        <div className="page-width svc-block" id="services">
          <div className="svc-head">
            <div><SectionLabel>{t.servicesEyebrow}</SectionLabel><h3>{t.servicesTitle}</h3></div>
            <p>{t.servicesDesc}</p>
          </div>
          <div className="services-grid">
            {t.services.map(([title, kicker, desc]) => (
              <article className="service-card" key={title}>
                <div className="service-top"><span className="service-kicker">{kicker}</span></div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
          <div className="services-cta">
            <a className="button button-white" href="mailto:iamnumachen@gmail.com">{t.servicesCta}<ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <section className="closing dark-section" id="contact">
        <div className="closing-grid"/>
        <div className="page-width closing-inner">
          
          <h2>{t.closingTitle}</h2><p>{t.closingDesc}</p>
          <a className="button button-white" href="mailto:iamnumachen@gmail.com">{t.contact}<ArrowUpRight size={16}/></a>
          <a className="closing-mail" href="mailto:iamnumachen@gmail.com">iamnumachen@gmail.com</a>
          <div className="closing-mark"><ZebraMark/></div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="page-width">
        <div className="footer-main">
          <div className="footer-brand"><Logo/><p>{t.footerDesc}</p><div className="footer-slogan">{t.footerLine}</div></div>
          <div className="footer-col"><b>{t.footerProduct}</b>
            <a href="#capabilities">{t.footerItems[0]}</a>
            <a href="#opensource">{t.footerItems[1]}</a>
            <a href="#services">{t.footerItems[2]}</a>
          </div>
          <div className="footer-col"><b>{t.footerResources}</b>
            <a href="/docs.html">{t.footerResourceItems[0]}</a>
            <a href="#how">{t.footerResourceItems[1]}</a>
            <a href="/logo/README-品牌规范.md">{t.footerResourceItems[2]}</a>
          </div>
          <div className="footer-col"><b>{t.footerAbout}</b>
            <a href="/brand.html">{t.footerAboutItems[0]}</a>
            <a href="#contact">{t.footerAboutItems[1]}</a>
          </div>
        </div>
        <div className="footer-bottom"><span>{t.footerCopy}</span><span>BUILT FOR CLARITY <span className="footer-cross">✳</span></span></div>
      </div>
    </footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);