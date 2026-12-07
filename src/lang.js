import { useState } from "react";

const KEY = "zebra-lang";

export function readLang() {
  try {
    return localStorage.getItem(KEY) === "en" ? "en" : "zh";
  } catch {
    return "zh";
  }
}

export function saveLang(lang) {
  try {
    localStorage.setItem(KEY, lang === "en" ? "en" : "zh");
  } catch {
    /* 隐私模式等场景忽略即可 */
  }
}

export function useLang() {
  const [lang, setLang] = useState(readLang);
  const toggleLang = () =>
    setLang((prev) => {
      const next = prev === "zh" ? "en" : "zh";
      saveLang(next);
      return next;
    });
  return [lang, toggleLang];
}
