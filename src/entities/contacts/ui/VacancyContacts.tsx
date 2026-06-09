import { useContactsStore } from "src/entities/contacts/model/store.ts";
import { useShallow } from "zustand/react/shallow";
import "@aejkatappaja/phantom-ui";

const VacancyContacts = () => {
  const [phone, telegram, isLoading] = useContactsStore(
    useShallow((state) => [state.phone, state.telegram, state.isLoading]),
  );

  if (!phone || !telegram) return null;
  return (
    <phantom-ui loading={isLoading} class={"block -mt-16"}>
      <div className={"text-white/40"}>
        <h3 className={"w-max"}>Contacts</h3>
        <ul>
          <li>
            <a href="tel:+88005553535">- Phone number: {phone}</a>
          </li>
          <li>
            <a href="https://t.me/durov" target={"_blank"}>
              - Telegram: {telegram}
            </a>
          </li>
        </ul>
      </div>
    </phantom-ui>
  );
};

export default VacancyContacts;
