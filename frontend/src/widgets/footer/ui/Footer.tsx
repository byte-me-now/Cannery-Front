import { Logo, Telegram } from "src/shared/assets/icons/";
import { Phone } from "lucide-react";

const BRAND_LINES = ["Береговський", "Консервний", "Завод"] as const;

const CONTACTS = [
  {
    href: "tel:+380634663548",
    icon: <Phone size={14} className={"text-green-400"} />,
    label: "+380 63 466 35 48",
  },
  {
    href: "https://t.me/Dmitry_Evdokimov140",
    icon: <Telegram className={"w-[14px] h-auto"} />,
    label: "@Dmitry_Evdokimov140",
    external: true,
  },
] as const;

const SectionLabel = ({ children }: { children: string }) => (
  <p className={"text-zinc-400 text-xs uppercase tracking-widest font-semibold mb-1"}>
    {children}
  </p>
);

const Footer = () => (
  <footer className={"backdrop-blur-xl z-50 bg-surface/70 py-7 px-3 sm:px-8 mt-10"}>
    <div className={"max-w-[1440px] mx-auto grid grid-cols-2 sm:flex sm:justify-between items-start gap-6 sm:gap-8"}>

      <div className={"flex flex-col leading-tight"}>
        {BRAND_LINES.map((line) => (
          <span key={line} className={"text-zinc-300 text-xs uppercase tracking-widest font-semibold"}>
            {line}
          </span>
        ))}
      </div>

      <div className={"flex flex-col gap-0.5"}>
        <p className={"text-zinc-500 text-sm"}>© 2026 Береговський консервний завод</p>
        <p className={"text-zinc-600 text-xs"}>Всі права захищені</p>
      </div>

      <div className={"flex flex-col gap-1.5"}>
        <SectionLabel>Контакти</SectionLabel>
        {CONTACTS.map(({ href, icon, label, ...rest }) => (
          <a
            key={href}
            href={href}
            target={"external" in rest && rest.external ? "_blank" : undefined}
            rel={"external" in rest && rest.external ? "noopener noreferrer" : undefined}
            className={"flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm"}
          >
            {icon}
            <span className={"break-all"}>{label}</span>
          </a>
        ))}
      </div>

      <a
        href="https://portalcode.online"
        target={"_blank"}
        rel={"noopener noreferrer"}
        className={"flex flex-col items-start sm:items-end gap-1 opacity-40 hover:opacity-70 transition-opacity"}
      >
        <span className={"text-zinc-500 text-[10px] uppercase tracking-widest"}>Designed & built by</span>
        <Logo className={"w-[80px] h-auto"} />
      </a>

    </div>
  </footer>
);

export default Footer;
