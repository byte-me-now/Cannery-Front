import { VacanciesList, HomeHero } from "src/widgets";

const Home = () => {
  return (
    <div className={"px-8 mx-auto"}>
      <HomeHero />

      <VacanciesList />
    </div>
  );
};

export default Home;
