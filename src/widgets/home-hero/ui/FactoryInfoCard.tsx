import about from "src/widgets/home-hero/assets/about-factory.jpg";
import { useTranslation } from "react-i18next";

const FactoryInfoCard = () => {
  const { t } = useTranslation();

  return (
    <div className={"p-3 rounded-2xl w-[350px] h-[350px] bg-surface"}>
      <div
        className={
          "bg-center bg-no-repeat bg-cover w-[330px] rounded-2xl h-[140px] mx-auto"
        }
        style={{ backgroundImage: `url(${about})` }}
      />
      <p
        className={
          "text-left uppercase mt-4 font-semibold text-[#497541] font-heading"
        }
      >
        {t("home-hero.about-title")}
      </p>
      <p className={"text-left text-body mt-2 text-zinc-400"}>
        {t("home-hero.about-description")}
      </p>
    </div>
  );
};

export default FactoryInfoCard;
