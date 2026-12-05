import styles from "./Projects.module.css";
import { useTranslation } from "react-i18next";
import { projects } from "../../data/projects";

const Projects = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {projects.map((project) => (
          <article
            key={project.id}
            className={`${styles.card} ${project.featured ? styles.featured : ""}`}
          >
            {project.featured && (
              <span className={styles.badge}>{t("projectsPage.featured")}</span>
            )}
            <h2>{project.title[lang] ?? project.title.en}</h2>
            <p>{project.description[lang] ?? project.description.en}</p>

            <ul className={styles.tags}>
              {project.tech.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className={styles.links}>
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t(link.labelKey)} →
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Projects;