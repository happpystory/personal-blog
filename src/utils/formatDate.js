export const formatDate = (date, language) =>
  new Date(date).toLocaleDateString(language === "jp" ? "ja-JP" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });