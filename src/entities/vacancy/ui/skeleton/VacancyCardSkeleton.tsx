const VacancyCardSkeleton = () => {
  return (
    <div
      className={
        "bg-surface block w-full mt-20 p-4 mx-auto rounded-2xl animate-pulse"
      }
    >
      <div className="w-1/3 h-4 bg-zinc-700 rounded mb-2" />
      <div className="w-1/2 h-6 bg-zinc-600 rounded mb-2" />
      <div className="w-1/4 h-4 bg-zinc-700 rounded mt-5" />
    </div>
  );
};

export default VacancyCardSkeleton;
