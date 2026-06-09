import { useAuthModalStore } from "src/features/auth-login/model/store.ts";
import { useShallow } from "zustand/react/shallow";
import { useTranslation } from "react-i18next";

const AuthModalTrigger = () => {
  const open = useAuthModalStore(useShallow((state) => state.open));
  const { t } = useTranslation();

  return (
    <button
      className={
        "text-accent text-body transition-all duration-200 hover:opacity-70 outline-none"
      }
      onClick={open}
    >
      {t("header.sign-in")}
    </button>
  );
};

export default AuthModalTrigger;
