import { useParams } from "react-router-dom";
import { VacancyHero, VacancySections } from "src/widgets";
import PageNotFound from "src/shared/ui/page-not-found/PageNotFound.tsx";
import { useSyncVacancy } from "src/entities/vacancy/lib/useSyncVacancy.ts";
import Spinner from "src/shared/ui/spinner/Spinner.tsx";
import ErrorMessage from "src/shared/ui/error-message/ErrorMessage.tsx";
import { useTranslation } from "react-i18next";
import { usePageMeta } from "src/shared/lib/hooks/usePageMeta/usePageMeta.ts";

const VacancyDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();

  usePageMeta({
    title: t("meta.homeTitle"),
    description: t("meta.homeDescription"),
  });

  const { currentVacancy, isLoadingCurrent, currentError, fetchVacancyById } =
    useSyncVacancy(id ?? "");

  const handleRetry = () => fetchVacancyById(Number(id));

  if (isLoadingCurrent) {
    return <Spinner visible={isLoadingCurrent} />;
  }

  if (currentError?.code === "NOT_FOUND") {
    return <PageNotFound />;
  }

  if (currentError) {
    return <ErrorMessage error={currentError} onRetry={handleRetry} />;
  }

  if (!currentVacancy) {
    return <PageNotFound />;
  }

  return (
    <div className={"px-3 sm:px-8 mx-auto"}>
      <VacancyHero />
      <VacancySections />
    </div>
  );
};

export default VacancyDetails;
