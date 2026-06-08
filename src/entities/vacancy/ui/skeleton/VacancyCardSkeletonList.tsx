import VacancyCardSkeleton from "src/entities/vacancy/ui/skeleton/VacancyCardSkeleton.tsx";

const VacancyCardSkeletonList = () => {
  return (
    <div className={"flex flex-col md:grid md:grid-cols-2 gap-5"}>
      {Array.from({ length: 4 }).map((_, i) => (
        <VacancyCardSkeleton key={i} />
      ))}
    </div>
  );
};

export default VacancyCardSkeletonList;
