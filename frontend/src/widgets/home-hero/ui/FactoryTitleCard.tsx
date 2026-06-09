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

    </div>
  );
};

export default FactoryTitleCard;
