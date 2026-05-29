import { type SubmitHandler, useForm } from "react-hook-form";
import type { LoginFormFields } from "src/features/auth-login/model/types.ts";
import toast from "react-hot-toast";
import { loginRequest } from "src/features/auth-login/api/login.ts";
import type { ApiError } from "src/entities/vacancy/api/types.ts";

export const useLoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormFields>();

  const onSubmit: SubmitHandler<LoginFormFields> = async ({
    email,
    password,
  }) => {
    try {
      await loginRequest(email, password);
    } catch (error) {
      const { message } = error as ApiError;
      toast.error(message);
    }
  };

  return {
    register,
    isSubmitting,
    onSubmit: handleSubmit(onSubmit),
  };
};
