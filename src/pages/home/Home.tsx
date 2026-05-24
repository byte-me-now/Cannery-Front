import { VacanciesList, HomeHero } from "src/widgets";

const Home = () => {
  return (
    <div className={"px-3 mx-auto"}>
      <HomeHero />

      <VacanciesList />
    </div>
  );
};

export default Home;
