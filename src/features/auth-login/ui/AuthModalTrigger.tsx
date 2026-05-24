import { useAuthModalStore } from "src/features/auth-login/model/store.ts";

const AuthModalTrigger = () => {
  const open = useAuthModalStore((state) => state.open);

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
