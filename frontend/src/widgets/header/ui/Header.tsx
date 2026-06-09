import { AuthModalTrigger } from "src/features/auth-login";
import DropdownFlags from "src/widgets/header/ui/DropdownFlags.tsx";

const BRAND_LINES = ["Береговський", "Консервний", "Завод"] as const;

const BrandName = () => (
  <a href="/" className={"flex flex-col leading-none"}>
    {BRAND_LINES.map((line) => (
      <span key={line} className={"text-[11px] font-semibold tracking-widest text-zinc-400 uppercase"}>
        {line}
      </span>
    ))}
  </a>
);

const Header = () => (
  <header className={"sticky top-0 backdrop-blur-xl z-50 bg-surface/70 py-4 px-3 sm:px-8"}>
    <div className={"max-w-[1440px] mx-auto flex justify-between w-full"}>
      <BrandName />
      <div className={"flex items-center gap-2 sm:gap-3"}>
        <DropdownFlags />
        <AuthModalTrigger />
      </div>
    </div>
  </header>
);

export default Header;
