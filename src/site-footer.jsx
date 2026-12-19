import React from "react";
import { copy } from "./copy.jsx";

export function SiteFooter({ lang = "zh", home = false }) {
  const t = copy[lang];
  const prefix = home ? "" : "/";
  return (
    <footer className="footer">
      <div className="page-width">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand" href={home ? "#top" : "/"} aria-label="ZebraOps home">
              <img className="brand-logo" src="/brand/logo-on-light.png" alt="ZebraOps" width="144" height="26" />
            </a>
            <p>{t.footerDesc}</p>
            <div className="footer-slogan">{t.footerLine}</div>
          </div>
          <div className="footer-col">
            <b>{t.footerProduct}</b>
            <a href={`${prefix}#capabilities`}>{t.footerItems[0]}</a>
            <a href={`${prefix}#opensource`}>{t.footerItems[1]}</a>
            <a href="/services.html">{t.servicesNav}</a>
          </div>
          <div className="footer-col">
            <b>{t.footerResources}</b>
            <a href="/docs.html">{t.footerResourceItems[0]}</a>
            <a href={`${prefix}#how`}>{t.footerResourceItems[1]}</a>
          </div>
          <div className="footer-col">
            <b>{t.footerAbout}</b>
            <a href="/brand.html">{t.footerAboutItems[0]}</a>
            <a href={`${prefix}#contact`}>{t.footerAboutItems[1]}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{t.footerCopy}</span>
          <span>BUILT FOR CLARITY <span className="footer-cross">✳</span></span>
        </div>
      </div>
    </footer>
  );
}
