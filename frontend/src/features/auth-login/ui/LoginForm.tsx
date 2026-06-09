import { useLoginForm } from "src/features/auth-login/lib/useLoginForm.ts";
import { SubmitButton } from "src/features/auth-login/ui/SubmitButton.tsx";
import { LoginFields } from "src/features/auth-login/ui/LoginFields.tsx";

const LoginForm = () => {
  const { isSubmitting, onSubmit } = useLoginForm();

  return (
    <form onSubmit={onSubmit} className={"flex flex-col gap-4 mt-8"}>
      <LoginFields />
      <SubmitButton isSubmitting={isSubmitting} />
    </form>
  );
};

export default LoginForm;
