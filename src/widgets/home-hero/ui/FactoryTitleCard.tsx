import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

const FactoryTitleCard = () => {
  const { t } = useTranslation();

  return (
    <div className={"text-left"}>
      <h1
        className={
          "uppercase text-h2 text-accent font-heading tracking-tight lg:text-h1"
        }
      >
        {t("home-hero.title")}
      </h1>
      <p
        className={
          "text-body  mt-4 text-zinc-100 whitespace-pre-line text-[14px] lg:text-[16px]"
        }
      >
        {t("home-hero.description")}
      </p>

      <div className="mt-10 inline-flex opacity-85 items-center border border-solid border-transparent transition-all duration-200 gap-2 rounded-2xl bg-primary hover:opacity-70 px-4 py-3 text-accent cursor-pointer">
        <span>{t("home-hero.button")}</span>

        <ChevronDown size={18} />
      </div>
    </div>
  );
};

export default FactoryTitleCard;
