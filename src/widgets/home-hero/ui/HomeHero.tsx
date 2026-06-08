import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

const HomeHero = () => {
  const { t } = useTranslation();

  return (
    <section className={"max-w-[1440px] mt-40  mx-auto text-center"}>
      <h1 className={"uppercase text-h1 text-accent tracking-tight"}>
        {t("home-hero.title")}
      </h1>
      <p className={"text-body  mt-4 text-zinc-400"}>
        {t("home-hero.description")}
      </p>

      <div className="mt-10 inline-flex items-center border border-solid border-transparent transition-all duration-200 gap-2 rounded-2xl bg-surface hover:border-primary px-4 py-3 text-accent cursor-pointer">
        <span>{t("home-hero.button")}</span>

        <ChevronDown size={18} />
      </div>
    </section>
  );
};

export default HomeHero;
