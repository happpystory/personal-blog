import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import styles from "./LanguageSwitcher.module.css";
import ukFlag from "../../assets/images/flag-uk.svg";
import jpFlag from "../../assets/images/flag-jp.svg";
import cnFlag from "../../assets/images/flag-cn.svg";
import deFlag from "../../assets/images/flag-de.svg";

// To add a language: add its flag file, add one line here, add its texts in i18n.js
const languages = [
  { code: "en", name: "English", flag: ukFlag, htmlLang: "en" },
  { code: "de", name: "Deutsch", flag: deFlag, htmlLang: "de" },
  { code: "jp", name: "日本語", flag: jpFlag, htmlLang: "ja" },
  { code: "zh", name: "中文", flag: cnFlag, htmlLang: "zh-CN" },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current =
    languages.find((lang) => lang.code === i18n.language) ?? languages[0];

  // close the menu on outside click or Escape
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  // tell the browser the page language (helps it pick the right Japanese/Chinese glyphs)
  useEffect(() => {
    document.documentElement.lang = current.htmlLang;
  }, [current.htmlLang]);

  const select = (code) => {
    i18n.changeLanguage(code);
    setOpen(false);
  };

  return (
    <div className={styles.switcher} ref={ref}>
      <button
        className={styles.trigger}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={`Language: ${current.name}`}
      >
        <img src={current.flag} alt="" />
      </button>

      {open && (
        <ul className={styles.menu}>
          {languages.map((lang) => (
            <li key={lang.code}>
              <button
                onClick={() => select(lang.code)}
                aria-current={lang.code === current.code ? "true" : undefined}
              >
                <img src={lang.flag} alt="" />
                <span>{lang.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitcher;
