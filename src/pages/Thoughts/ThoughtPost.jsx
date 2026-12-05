import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./Thoughts.module.css";
import { thoughts } from "../../data/thoughts";
import { formatDate } from "../../utils/formatDate";

const ThoughtPost = () => {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const post = thoughts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className={styles.container}>
        <p>{t("thoughtsPage.notFound")}</p>
        <Link to="/thoughts" className={styles.readMore}>
          ← {t("thoughtsPage.back")}
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <article className={styles.post}>
        <div className={styles.meta}>
          <span className={styles.category}>
            {t(`thoughtsPage.categories.${post.category}`)}
          </span>
          <span>{formatDate(post.date, lang)}</span>
        </div>
        <h2>{post.title[lang]}</h2>
        {post.content[lang].map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>

      <Link to="/thoughts" className={styles.readMore}>
        ← {t("thoughtsPage.back")}
      </Link>
    </div>
  );
};

export default ThoughtPost;