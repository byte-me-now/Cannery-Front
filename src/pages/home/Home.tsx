import { ChevronDown } from "lucide-react";
import { VacanciesList } from "src/widgets";

const Home = () => {
  return (
    <div className={"px-3 mx-auto"}>
      <section className={"max-w-[1440px] mt-40  mx-auto text-center"}>
        <h1 className={"uppercase text-h1 text-accent tracking-tight"}>
          Work with us.
        </h1>
        <p className={"text-body  mt-4 text-zinc-400"}>
          Explore our careers page and see if any of our open jobs would be a
          great fit for you.
        </p>

        <div className="mt-10 inline-flex items-center border border-solid border-transparent transition-all duration-200 gap-2 rounded-2xl bg-surface hover:border-primary px-4 py-3 text-accent cursor-pointer">
          <span>Featured</span>

          <ChevronDown size={18} />
        </div>
      </section>

      <VacanciesList />
    </div>
  );
};

export default Home;
