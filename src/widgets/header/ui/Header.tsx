import { Logo } from "src/shared/assets/icons/index";
import { AuthModalTrigger } from "src/features/auth-login";
import UkraineFlag from "src/shared/assets/icons/flags/ukraine.svg";

const Header = () => {
  return (
    <header
      className={"sticky top-0 backdrop-blur-xl z-50 bg-surface/70 py-4 px-8"}
    >
      <div className={"max-w-[1440px] mx-auto flex justify-between w-full"}>
        <a href="/">
          <Logo className={"w-[200px] h-auto"} />
        </a>

        <div className={"flex items-center gap-3"}>
          <button>
            <UkraineFlag className={"w-[30px] h-[30px]"} />
          </button>
          <AuthModalTrigger />
        </div>
      </div>
    </header>
  );
};

export default Header;
