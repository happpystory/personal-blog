import { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./Navbar.module.css";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";

const linkClass = ({ isActive }) => (isActive ? styles.active : "");

const Navbar = () => {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // close the mobile menu on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  return (
    <nav className={styles.navbar} ref={navRef}>
      <div className={styles.items}>
        <div className={styles.app__title}>
          <Link to="/" onClick={closeMenu}>
            @Tisho
          </Link>
        </div>

        <div className={styles.left__items}>
          <div
            id="main-menu"
            className={`${styles.content__links} ${menuOpen ? styles.open : ""}`}
          >
            <NavLink to="/about" className={linkClass} onClick={closeMenu}>
              {t("about")}
            </NavLink>
            <NavLink to="/projects" className={linkClass} onClick={closeMenu}>
              {t("projects")}
            </NavLink>
            <NavLink to="/thoughts" className={linkClass} onClick={closeMenu}>
              {t("thoughts")}
            </NavLink>
            <NavLink to="/contact" className={linkClass} onClick={closeMenu}>
              {t("contact")}
            </NavLink>
          </div>

          <LanguageSwitcher />

          <button
            className={styles.menuButton}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            aria-label={t("menu")}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;