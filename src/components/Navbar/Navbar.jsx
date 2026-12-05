import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./Navbar.module.css";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";

const linkClass = ({ isActive }) => (isActive ? styles.active : "");

const Navbar = () => {
  const { t } = useTranslation();

  return (
    <nav className={styles.navbar}>
      <div className={styles.items}>
        <div className={styles.app__title}>
          <Link to="/">@Tisho</Link>
        </div>

        <div className={styles.left__items}>
          <div className={styles.content__links}>
            <NavLink to="/about" className={linkClass}>
              {t("about")}
            </NavLink>
            <NavLink to="/projects" className={linkClass}>
              {t("projects")}
            </NavLink>
            <NavLink to="/thoughts" className={linkClass}>
              {t("thoughts")}
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              {t("contact")}
            </NavLink>
          </div>

          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;