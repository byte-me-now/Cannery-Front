import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

const BackLink = () => {
  const { t } = useTranslation();

  return (
    <Link
      to={"/"}
      className={
        "text-accent flex gap-3 items-center h-20 w-max transition-all duration-200 hover:text-primary"
      }
    >
      <ArrowLeft strokeWidth={1} />
      {t("vacancy-hero.back-button")}
    </Link>
  );
};

export default BackLink;
