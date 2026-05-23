import { useAuthModalStore } from "src/features/auth-login/model/store.ts";

const AuthModalTrigger = () => {
  const open = useAuthModalStore((state) => state.open);

  return (
    <button className={"text-accent text-body"} onClick={open}>
      Sign in
    </button>
  );
};

export default AuthModalTrigger;
