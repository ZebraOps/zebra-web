import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight } from "lucide-react";
import "./style.css";
import "./brand.css";
import { copy } from "./copy.jsx";
import { SiteHeader } from "./site-header.jsx";
import { readLang, saveLang } from "./lang.js";

function Wordmark({ onDark = false }) {
  return <a className="brand" href="/" aria-label="ZebraOps home">
    <img className="brand-logo" src={onDark ? "/brand/logo-on-dark.png" : "/brand/logo-on-light.png"} alt="ZebraOps" />
  </a>;
}

function BrandPage() {
  const [lang, setLang] = useState(readLang);
  const t = copy[lang];
  const isZh = lang === "zh";
  const toggleLang = () => setLang(prev => {
    const next = prev === "zh" ? "en" : "zh";
    saveLang(next);
    return next;
  });
  useEffect(() => {
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    document.title = isZh ? "品牌故事 — ZebraOps" : "Brand Story — ZebraOps";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", isZh
      ? "ZebraOps 品牌故事：十二年一线运维经历、斑马的命名由来，以及我们对下一代智能运维的使命、愿景与价值观。"
      : "The ZebraOps brand story: twelve years on the front line, the origin of the name, and our mission, vision and values for the next generation of operations.");
  }, [lang, isZh]);

  return <div className={isZh ? "app lang-zh" : "app lang-en"} id="top">
    <SiteHeader solid active="brand" lang={lang} onToggleLang={toggleLang} />

    <main>
      <section className="brand section-light brand-page" id="brand">
        <div className="page-width">
          <div className="section-heading split-heading">
            <div>
              <div className="section-label"><span className="label-dot" />{t.brandEyebrow}</div>
              <h2>{t.brandTitle}</h2>
            </div>
            <p>{t.brandDesc}</p>
          </div>

          <p className="story-lead">{t.storyLead}</p>
          <div className="story-grid">
            {t.storyChapters.map((c) => (
              <article className="story-card" key={c.num}>
                <div className="story-top"><span className="story-num">{c.num}</span><span className="story-kicker">{c.kicker}</span></div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <blockquote className="story-quote">{t.storyQuote}</blockquote>

          <div className="brand-grid">
            <div className="brand-statement">
              <div className="brand-k">{t.brandMissionLabel}</div>
              <p className="brand-mission">{t.brandMission}</p>
              <div className="brand-k">{t.brandVisionLabel}</div>
              <p className="brand-vision">{t.brandVision}</p>
            </div>
            <div className="brand-side">
              <div className="brand-k">{t.brandVPLabel}</div>
              <p className="brand-vp">{t.brandVP}</p>
            </div>
          </div>

          <div className="brand-values">
            <div className="brand-k">{t.brandValuesLabel}</div>
            <div className="values-grid">
              {t.brandValues.map(([en, zhLabel, desc]) => (
                <div className="value" key={en}>
                  <h3>{en}</h3>
                  <span className="value-zh">{zhLabel}</span>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="beliefs">
            <div className="brand-k">{t.beliefsTitle}</div>
            <div className="beliefs-grid">
              {t.beliefs.map((b, i) => (
                <div className="belief" key={i}><p>{b}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="page-width">
        <div className="footer-main">
          <div className="footer-brand"><Wordmark /><p>{t.footerDesc}</p><div className="footer-slogan">{t.footerLine}</div></div>
          <div className="footer-col"><b>{t.footerProduct}</b>
            <a href="/#capabilities">{t.footerItems[0]}</a>
            <a href="/#opensource">{t.footerItems[1]}</a>
            <a href="/#services">{t.footerItems[2]}</a>
          </div>
          <div className="footer-col"><b>{t.footerResources}</b>
            <a href="/docs.html">{t.footerResourceItems[0]}</a>
            <a href="/#how">{t.footerResourceItems[1]}</a>
            <a href="/logo/README-品牌规范.md">{t.footerResourceItems[2]}</a>
          </div>
          <div className="footer-col"><b>{t.footerAbout}</b>
            <a href="/brand.html">{t.footerAboutItems[0]}</a>
            <a href="/#contact">{t.footerAboutItems[1]}</a>
          </div>
        </div>
        <div className="footer-bottom"><span>{t.footerCopy}</span><span>BUILT FOR CLARITY <span className="footer-cross">✳</span></span></div>
      </div>
    </footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<BrandPage />);
