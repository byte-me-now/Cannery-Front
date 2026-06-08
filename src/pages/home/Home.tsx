import { VacanciesList, HomeHero } from "src/widgets";
import { useTranslation } from "react-i18next";
import { usePageMeta } from "src/shared/lib/hooks/usePageMeta/usePageMeta.ts";

const Home = () => {
  const { t } = useTranslation();

  usePageMeta({
    title: t("meta.homeTitle"),
    description: t("meta.homeDescription"),
  });
  return (
    <div className={"px-8 sm:px-0 mx-auto"}>
      <HomeHero />

      <VacanciesList />
    </div>
  );
};

export default Home;
