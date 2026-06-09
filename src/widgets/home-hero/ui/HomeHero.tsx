import backgroundImage from "src/widgets/home-hero/assets/hero-back.jpg";
import FactoryInfoCard from "src/widgets/home-hero/ui/FactoryInfoCard.tsx";
import FactoryTitleCard from "src/widgets/home-hero/ui/FactoryTitleCard.tsx";

const HomeHero = () => {
  return (
    <section
      className={
        "w-[100vw] -ml-8 px-8 py-20 bg-cover bg-center bg-no-repeat  mx-auto text-center"
      }
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className={"max-w-[1440px] flex justify-between mx-auto"}>
        <FactoryTitleCard />
        <FactoryInfoCard />
      </div>
    </section>
  );
};

export default HomeHero;
