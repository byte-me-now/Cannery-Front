interface VacancyMetaPointsListProps {
  points: string | string[];
}

const VacancyMetaPointsList = ({ points }: VacancyMetaPointsListProps) => {
  return (
    <ul className={"list-disc list-inside"}>
      {typeof points === "string" ? (
        <p className={"text-zinc-400 max-w-[400px]"}>{points}</p>
      ) : (
        points.map((point) => (
          <li key={point} className={"text-zinc-400 text-body"}>
            {point}
          </li>
        ))
      )}
    </ul>
  );
};

export default VacancyMetaPointsList;
