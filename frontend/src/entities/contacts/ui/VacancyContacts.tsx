import { useContactsStore } from "src/entities/contacts/model/store.ts";
import { useShallow } from "zustand/react/shallow";
import { Phone, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { ReactNode } from "react";

interface ContactItemProps {
  href: string;
  icon: ReactNode;
  label: string;
  external?: boolean;
}

const ContactItem = ({ href, icon, label, external }: ContactItemProps) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    className={"flex items-center gap-3 group"}
  >
    <div className={"p-2 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors shrink-0"}>
      {icon}
    </div>
    <span className={"text-zinc-300 group-hover:text-white transition-colors text-[15px] break-all"}>
      {label}
    </span>
  </a>
);

const stripAt = (handle: string) =>
  handle.startsWith("@") ? handle.slice(1) : handle;

const VacancyContacts = () => {
  const { t } = useTranslation();
  const [phone, telegram, isLoading] = useContactsStore(
    useShallow((state) => [state.phone, state.telegram, state.isLoading]),
  );

  if (isLoading || (!phone && !telegram)) return null;

  return (
    <div className={"bg-surface rounded-2xl p-4 sm:p-6 flex flex-col gap-4"}>
      <h3 className={"text-zinc-300 font-heading font-semibold text-[18px]"}>
        {t("vacancy-hero.contacts-title")}
      </h3>

      <div className={"flex flex-col gap-3"}>
        {phone && (
          <ContactItem
            href={`tel:${phone}`}
            icon={<Phone size={18} className={"text-green-400"} />}
            label={phone}
          />
        )}
        {telegram && (
          <ContactItem
            href={`https://t.me/${stripAt(telegram)}`}
            icon={<Send size={18} style={{ color: "#2AABEE" }} />}
            label={telegram}
            external
          />
        )}
      </div>
    </div>
  );
};

export default VacancyContacts;
