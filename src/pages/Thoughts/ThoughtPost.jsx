import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";
import styles from "./Thoughts.module.css";
import { getPost } from "../../utils/posts";
import { formatDate } from "../../utils/formatDate";

const ThoughtPost = () => {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const post = getPost(slug, lang);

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

  // how markdown elements are rendered
  const components = {
    // ![alt](lake.jpg) → /personal-blog/posts/<slug>/lake.jpg
    img: ({ src, alt }) => {
      const isRelative = !/^(https?:)?\/\//.test(src) && !src.startsWith("/");
      const fullSrc = isRelative
        ? `${import.meta.env.BASE_URL}posts/${slug}/${src}`
        : src;
      return <img src={fullSrc} alt={alt} loading="lazy" />;
    },
    // external links open in a new tab
    a: ({ href, children }) => {
      const isExternal = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  };

  return (
    <div className={styles.container}>
      <article className={styles.post}>
        <div className={styles.meta}>
          <span className={styles.category}>
            {t(`thoughtsPage.categories.${post.category}`)}
          </span>
          <span>{formatDate(post.date, lang)}</span>
        </div>
        <h2>{post.title}</h2>

        <div className={styles.content}>
          <ReactMarkdown components={components}>{post.body}</ReactMarkdown>
        </div>
      </article>

      <Link to="/thoughts" className={styles.readMore}>
        ← {t("thoughtsPage.back")}
      </Link>
    </div>
  );
};

export default ThoughtPost;