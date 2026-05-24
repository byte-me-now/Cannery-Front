import Logo from "src/shared/assets/icons/logo-portalCode.svg";

const Footer = () => {
  return (
    <footer
      className={
        "sticky top-0 backdrop-blur-xl z-50 bg-surface/70 py-4 px-3 mt-20"
      }
    >
      <div className={"max-w-[1440px] mx-auto flex items-center w-full"}>
        <a href="/" className={"block mx-auto"}>
          <Logo className={"w-[200px] h-auto"} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
