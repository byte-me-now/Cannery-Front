import about from "src/widgets/home-hero/assets/about-factory.jpg";
import { useTranslation } from "react-i18next";

const FactoryInfoCard = () => {
  const { t } = useTranslation();

  return (
    <div className={"p-5 rounded-3xl w-[295px] hidden sm:block bg-surface shadow-lg"}>
      <div
        className={
          "bg-center bg-no-repeat bg-cover w-full rounded-2xl h-[130px]"
        }
        style={{ backgroundImage: `url(${about})` }}
      />
      <p
        className={
          "text-left uppercase mt-5 font-semibold text-[#497541] font-heading tracking-widest text-[11px]"
        }
      >
        {t("home-hero.about-title")}
      </p>
      <p className={"text-left text-[13px] mt-3 text-zinc-400 leading-relaxed"}>
        {t("home-hero.about-description")}
      </p>
    </div>
  );
};

export default FactoryInfoCard;
