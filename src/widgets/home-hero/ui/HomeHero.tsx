import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import backgroundImage from "src/widgets/home-hero/assets/hero-back.jpg";
import FactoryInfoCard from "src/widgets/home-hero/ui/FactoryInfoCard.tsx";

const HomeHero = () => {
  const { t } = useTranslation();

  return (
    <section
      className={
        "w-[100vw] -ml-8 px-8 py-20 bg-cover bg-center bg-no-repeat  mx-auto text-center"
      }
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className={"max-w-[1440px] flex justify-between mx-auto"}>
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

        <FactoryInfoCard />
      </div>
    </section>
  );
};

export default HomeHero;
