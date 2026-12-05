import styles from "./Contact.module.css";
import { useTranslation } from "react-i18next";

const contacts = [
  {
    labelKey: "contactPage.email",
    text: "tishoyanchev@gmail.com",
    href: "mailto:tishoyanchev@gmail.com",
  },
  {
    labelKey: "contactPage.linkedin",
    text: "https://www.linkedin.com/in/tisho-yanchev-6b478b44/",
    href: "https://www.linkedin.com/in/tisho-yanchev-6b478b44/",
  },
  {
    labelKey: "contactPage.github",
    text: "github.com/happpystory",
    href: "https://github.com/happpystory",
  },
];

const Contact = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.container}>
      <p className={styles.intro}>{t("contactPage.intro")}</p>

      <ul className={styles.list}>
        {contacts.map((contact) => (
          <li key={contact.labelKey} className={styles.item}>
            <span className={styles.label}>{t(contact.labelKey)}</span>
            <a
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {contact.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Contact;