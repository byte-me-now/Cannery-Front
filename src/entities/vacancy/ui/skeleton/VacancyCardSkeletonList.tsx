import VacancyCardSkeleton from "src/entities/vacancy/ui/skeleton/VacancyCardSkeleton.tsx";

const VacancyCardSkeletonList = () => {
  return Array.from({ length: 5 }).map((_, i) => (
    <VacancyCardSkeleton key={i} />
  ));
};

export default VacancyCardSkeletonList;
