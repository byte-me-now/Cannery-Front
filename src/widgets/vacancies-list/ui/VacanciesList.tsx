import { vacancies } from "src/entities/vacancy/api/mock.ts";
import { Link } from "react-router";

const VacanciesList = () => {
  return (
    <section
      className={
        "max-w-[1440px] mt-36 py-5  mx-auto text-center space-y-8 overflow-x-hidden"
      }
    >
      {vacancies.map((vacancy) => (
        <Link
          to={`/vacancy/${vacancy.id}`}
          key={vacancy.id}
          className={
            "bg-surface block w-[75%]  py-4 mx-auto border border-transparent hover:border-primary hover:scale-[1.05] transition-all cursor-pointer duration-200 border-solid rounded-2xl "
          }
        >
          <p className={"text-body text-zinc-200"}>{vacancy.category}</p>
          <h2 className={"text-h2 text-zinc-100"}>{vacancy.title}</h2>
          <p className={" text-zinc-400 mt-5"}>{vacancy.location}</p>
        </Link>
      ))}
    </section>
  );
};

export default VacanciesList;
