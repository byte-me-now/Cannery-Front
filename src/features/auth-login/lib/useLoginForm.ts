import { type SubmitHandler, useForm } from "react-hook-form";
import type { LoginFormFields } from "src/features/auth-login/model/types.ts";
import toast from "react-hot-toast";

export const useLoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormFields>();

  const onSubmit: SubmitHandler<LoginFormFields> = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.error("Invalid credentials");
  };

  return {
    register,
    isSubmitting,
    onSubmit: handleSubmit(onSubmit),
  };
};
