import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./Thoughts.module.css";
import { thoughts, categories } from "../../data/thoughts";
import { formatDate } from "../../utils/formatDate";

const Thoughts = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [category, setCategory] = useState("all");

  const posts = thoughts
    .filter((post) => category === "all" || post.category === category)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className={styles.container}>
      <div className={styles.filters}>
        {["all", ...categories].map((c) => (
          <button
            key={c}
            className={c === category ? styles.activeFilter : ""}
            onClick={() => setCategory(c)}
          >
            {t(`thoughtsPage.categories.${c}`)}
          </button>
        ))}
      </div>

      {posts.length === 0 && <p>{t("thoughtsPage.empty")}</p>}

      {posts.map((post) => (
        <article key={post.slug} className={styles.post}>
          <div className={styles.meta}>
            <span className={styles.category}>
              {t(`thoughtsPage.categories.${post.category}`)}
            </span>
            <span>{formatDate(post.date, lang)}</span>
          </div>
          <h2>
            <Link to={`/thoughts/${post.slug}`}>{post.title[lang]}</Link>
          </h2>
          <p>{post.excerpt[lang]}</p>
          <Link to={`/thoughts/${post.slug}`} className={styles.readMore}>
            {t("thoughtsPage.readMore")} →
          </Link>
        </article>
      ))}
    </div>
  );
};

export default Thoughts;