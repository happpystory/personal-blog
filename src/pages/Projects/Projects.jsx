import styles from "./Projects.module.css";
import { useTranslation } from "react-i18next";
import { projects } from "../../data/projects";
import { techIcons } from "../../data/techIcons";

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

            <ul className={styles.techList}>
              {project.tech.map((name) => {
                const tech = techIcons[name];
                if (!tech) {
                  return (
                    <li key={name} className={styles.techText}>
                      {name}
                    </li>
                  );
                }

                const Icon = tech.icon;
                return (
                  <li key={name}>
                    <Icon size={24} color={tech.color} title={name} />
                  </li>
                );
              })}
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