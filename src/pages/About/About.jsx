import styles from "./About.module.css";
import profilePic from "../../assets/images/profile-pic.png";
import { useTranslation } from "react-i18next";

const techStack = [
  {
    labelKey: "aboutPage.stackCore",
    items: ["JavaScript", "TypeScript", "React", "Stencil.js", "Web Components"],
  },
  {
    labelKey: "aboutPage.stackStyling",
    items: ["CSS", "Sass", "Tailwind", "Bootstrap", "Figma"],
  },
  {
    labelKey: "aboutPage.stackBackend",
    items: ["Node.js", "Express.js", "MongoDB", "SQL"],
  },
  {
    labelKey: "aboutPage.stackTools",
    items: ["Git", "Vite", "Storybook", "GitHub Actions"],
  },
];

// level: fixed text that is the same in every language (like "JLPT N2")
// levelKey: a translated text from i18n.js
const spokenLanguages = [
  { nameKey: "aboutPage.langBulgarian", levelKey: "aboutPage.levelNative" },
  { nameKey: "aboutPage.langEnglish", levelKey: "aboutPage.levelFluent" },
  { nameKey: "aboutPage.langJapanese", level: "JLPT N2" },
  { nameKey: "aboutPage.langGerman", level: "A2" },
  { nameKey: "aboutPage.langChinese", levelKey: "aboutPage.levelBasic" },
];

const About = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        <div className={styles.imgWrapper}>
          <img src={profilePic} alt="profile picture" />
        </div>

        <div className={styles.textWrapper}>
          <h2>{t("aboutPage.greeting")}</h2>
          <p>{t("aboutPage.intro")}</p>

          <h2>{t("aboutPage.startedTitle")}</h2>
          <p>{t("aboutPage.started")}</p>

          <h2>{t("aboutPage.dreamTitle")}</h2>
          <p>{t("aboutPage.dream")}</p>

          <h2>{t("aboutPage.applicationTitle")}</h2>
          <p>{t("aboutPage.application1")}</p>
          <p>{t("aboutPage.application2")}</p>
          <p>{t("aboutPage.application3")}</p>
          <p>{t("aboutPage.application4")}</p>
          <p>{t("aboutPage.application5")}</p>

          <h2>{t("aboutPage.todayTitle")}</h2>
          <p>{t("aboutPage.today1")}</p>
          <p>{t("aboutPage.today2")}</p>
          <p>{t("aboutPage.today3")}</p>

          <h2>{t("aboutPage.stackTitle")}</h2>
          {techStack.map((group) => (
            <div key={group.labelKey} className={styles.stackGroup}>
              <h3>{t(group.labelKey)}</h3>
              <ul className={styles.tags}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}

          <h2>{t("aboutPage.langTitle")}</h2>
          <ul className={styles.tags}>
            {spokenLanguages.map((lang) => (
              <li key={lang.nameKey}>
                {t(lang.nameKey)} · {lang.levelKey ? t(lang.levelKey) : lang.level}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
