import { Logo } from "src/shared/assets/icons/index";
import { LinkedIn, Telegram } from "src/shared/assets/icons/";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className={"backdrop-blur-xl z-50 bg-surface/70 py-7 px-8 mt-10"}>
      <div
        className={
          "max-w-[1440px] mx-auto flex justify-center items-center w-full flex-col"
        }
      >
        <a href="/" className={"block mx-auto"}>
          <Logo className={"w-[200px] h-auto"} />
        </a>
        <p className={"text-zinc-400 mt-4"}>
          {" "}
          © 2026 PortalCode. {t("footer.rights")}
        </p>
        <p className={"text-zinc-500 mt-4 whitespace-pre-line text-center"}>
          {t("footer.disclaimer")}
        </p>
        <div className={"flex gap-3 mt-6 items-center"}>
          <a href="https://t.me/portalcodeweb" target={"_blank"}>
            <Telegram className={"w-[40px] h-auto"} />
          </a>
          <a target={"_blank"}>
            <LinkedIn className={"w-[50px] h-auto"} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
