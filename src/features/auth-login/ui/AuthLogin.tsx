import { useAuthModalStore } from "src/features/auth-login/model/store.ts";
import LoginForm from "src/features/auth-login/ui/LoginForm.tsx";
import Modal from "src/shared/ui/modal/Modal.tsx";
import { useTranslation } from "react-i18next";

const AuthLogin = () => {
  const { isOpen, close } = useAuthModalStore();
  const { t } = useTranslation();

  return (
    <Modal isOpen={isOpen} close={close}>
      <h2 className="text-h2 text-accent text-center">{t("auth.title")}</h2>
      <LoginForm />
    </Modal>
  );
};

export default AuthLogin;
