const VacancyCardSkeleton = () => {
  return (
    <div className={"bg-surface w-full p-3 py-4 rounded-2xl animate-pulse flex flex-col gap-4"}>
      <div className="w-1/4 h-7 bg-zinc-700 rounded-2xl" />
      <div className="flex justify-between items-center gap-2">
        <div className="w-1/2 h-6 bg-zinc-600 rounded" />
        <div className="w-1/4 h-5 bg-zinc-700 rounded" />
      </div>
      <div className="w-1/3 h-5 bg-zinc-700 rounded" />
    </div>
  );
};

export default VacancyCardSkeleton;
