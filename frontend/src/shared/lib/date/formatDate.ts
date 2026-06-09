import i18n from "src/shared/i18n/index.ts";

export const formatDate = (dateString: string) => {
  console.log(dateString);
  if (!dateString) return "";
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return dateString;
  }

  const locale = i18n.language || "uk";
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};
