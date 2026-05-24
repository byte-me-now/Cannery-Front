import type { UseFormRegister } from "react-hook-form";
import type { LoginFormFields } from "src/features/auth-login/model/types.ts";

type LoginInputProps = {
  name: "email" | "password";
  type: string;
  placeholder: string;
  register: UseFormRegister<LoginFormFields>;
};

export const LoginInput = ({
  name,
  type,
  placeholder,
  register,
}: LoginInputProps) => {
  return (
    <input
      type={type}
      {...register(name)}
      required
      className={
        "bg-transparent border-muted border-[1px] rounded-[8px] py-[10px] px-[12px] text-body outline-none text-accent w-full focus:border-primary"
      }
      placeholder={placeholder}
    />
  );
};
