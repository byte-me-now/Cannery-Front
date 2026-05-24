import { useAuthModalStore } from "src/features/auth-login/model/store.ts";
import { useShallow } from "zustand/react/shallow";

const AuthModalTrigger = () => {
  const open = useAuthModalStore(useShallow((state) => state.open));

  return (
    <button
      className={
        "text-accent text-body transition-all duration-200 hover:opacity-70 outline-none"
      }
      onClick={open}
    >
      Sign in
    </button>
  );
};

export default AuthModalTrigger;
