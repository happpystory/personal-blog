import { Link, NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";
import { useTranslation } from "react-i18next";
import ukFlag from "../../assets/images/flag-uk.svg";
import jpFlag from "../../assets/images/flag-jp.svg";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const linkClass = ({ isActive }) => (isActive ? styles.active : "");
  const isEnglish = i18n.language === "en";

  const toggleLanguage = () => {
    i18n.changeLanguage(isEnglish ? "jp" : "en");
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.items}>
        <div className={styles.app__title}>
          <Link to="/">@Tisho</Link>
        </div>
        <div className={styles.left__items}>
          <div className={styles.content__links}>
            <NavLink to="/about" className={linkClass}>{t("about")}</NavLink>
            <NavLink to="/projects" className={linkClass}>{t("projects")}</NavLink>
            <NavLink to="/thoughts" className={linkClass}>{t("thoughts")}</NavLink>
            <NavLink to="/contact" className={linkClass}>{t("contact")}</NavLink>
          </div>

          <div className={styles.flag__wrapper}>
            <button
              onClick={toggleLanguage}
              aria-label={isEnglish ? "Switch to Japanese" : "Switch to English"}
            >
              <img
                src={isEnglish ? jpFlag : ukFlag}
                alt={isEnglish ? "Japanese" : "English"}
              />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;