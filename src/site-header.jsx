import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { copy } from "./copy.jsx";

function Logomark({ home }) {
  return <a className="brand" href={home ? "#top" : "/"} aria-label="ZebraOps home">
    <span className="brand-mark" aria-hidden="true" />
    <img className="brand-word" src="/brand/wordmark-on-dark.png" alt="ZebraOps" />
  </a>;
}

/**
 * 全站共用导航。首页、品牌故事、系统文档使用同一套菜单与移动端交互。
 *
 * @param lang         "zh" | "en"
 * @param onToggleLang 语言切换回调（文档页不传）
 * @param active       "brand" | "docs"，用于高亮当前页
 * @param solid        子页面使用：页头从加载起就是固定深色
 * @param home         首页模式：区块项滚动定位，联系入口滚动到 #contact
 * @param showLang     是否显示中/EN 切换
 */
export function SiteHeader({ lang = "zh", onToggleLang, active, solid = false, home = false, showLang = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = copy[lang];
  const isZh = lang === "zh";

  useEffect(() => {
    if (solid) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const go = (id) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    setMenuOpen(false);
  };

  const items = [
    { key: "home", label: t.nav[0], id: "top" },
    { key: "capabilities", label: t.nav[1], id: "capabilities" },
    { key: "how", label: t.nav[2], id: "how" },
    { key: "opensource", label: t.nav[3], id: "opensource" },
    { key: "services", label: t.servicesNav, href: "/services.html", page: "services" },
    { key: "brand", label: t.nav[4], href: "/brand.html", page: "brand" },
    { key: "docs", label: t.docsNav, href: "/docs.html", page: "docs" }
  ];

  return <header className={`header ${solid || scrolled ? "scrolled" : ""}`}>
    <div className="nav-wrap">
      <Logomark home={home} />
      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label={isZh ? "主导航" : "Primary navigation"}>
        {items.map((n) => n.page
          ? <a key={n.key} className={active === n.page ? "is-active" : ""} aria-current={active === n.page ? "page" : undefined} href={n.href}>{n.label}</a>
          : home
            ? <button type="button" key={n.key} onClick={() => go(n.id)}>{n.label}</button>
            : <a key={n.key} href={n.key === "home" ? "/" : `/#${n.id}`}>{n.label}</a>)}
        {home
          ? <button type="button" className="mobile-contact" onClick={() => go("contact")}>{t.login}<ArrowUpRight size={14} /></button>
          : <a className="mobile-contact" href="/#contact">{t.login}<ArrowUpRight size={14} /></a>}
      </nav>
      <div className="nav-actions">
        {showLang && <button type="button" className="lang-switch" onClick={onToggleLang} aria-label="Switch language"><span className={isZh ? "active" : ""}>中</span><i>/</i><span className={isZh ? "" : "active"}>EN</span></button>}
        {home
          ? <button type="button" className="nav-cta" onClick={() => go("contact")}>{t.login}<ArrowUpRight size={14} /></button>
          : <a className="nav-cta" href="/#contact">{t.login}<ArrowUpRight size={14} /></a>}
        <button type="button" className={`menu-toggle ${menuOpen ? "is-open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? (isZh ? "关闭菜单" : "Close menu") : (isZh ? "打开菜单" : "Open menu")} aria-expanded={menuOpen}><span /><span /><span /></button>
      </div>
    </div>
  </header>;
}
