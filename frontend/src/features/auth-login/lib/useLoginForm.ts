import { type SubmitHandler, useForm } from "react-hook-form";
import type { LoginFormFields } from "src/features/auth-login/model/types.ts";
import toast from "react-hot-toast";
import { loginRequest } from "src/features/auth-login/api/login.ts";
import type { ApiError } from "src/entities/vacancy/api/types.ts";
import { useTranslation } from "react-i18next";

export const useLoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormFields>();

  const { t } = useTranslation();

  const onSubmit: SubmitHandler<LoginFormFields> = async ({
    email,
    password,
  }) => {
    try {
      await loginRequest(email, password);
    } catch (error) {
      const { code } = error as ApiError;
      toast.error(t(`toast-errors.${code}`));
    }
  };

  return {
    register,
    isSubmitting,
    onSubmit: handleSubmit(onSubmit),
  };
};
