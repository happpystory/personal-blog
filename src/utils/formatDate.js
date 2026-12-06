const locales = { en: "en-GB", jp: "ja-JP", zh: "zh-CN", de: "de-AT" };

export const formatDate = (date, language) =>
  new Date(date).toLocaleDateString(locales[language] ?? "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
