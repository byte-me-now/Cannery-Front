import Logo from "src/shared/assets/icons/logo-portalCode.svg";
import { AuthModalTrigger } from "src/features/auth-login";

const Header = () => {
  return (
    <header
      className={"sticky top-0 backdrop-blur-xl z-50 bg-surface/70 py-4 px-3"}
    >
      <div className={"max-w-[1440px] mx-auto flex justify-between w-full"}>
        <a href="/">
          <Logo className={"w-[200px] h-auto"} />
        </a>

        <AuthModalTrigger />
      </div>
    </header>
  );
};

export default Header;
