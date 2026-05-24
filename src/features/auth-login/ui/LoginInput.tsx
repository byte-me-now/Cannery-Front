import type { UseFormRegister } from "react-hook-form";
import type {
  LoginFormFields,
  FieldValues,
} from "src/features/auth-login/model/types.ts";

type LoginInputProps = {
  field: FieldValues;
  register: UseFormRegister<LoginFormFields>;
};

export const LoginInput = ({ field, register }: LoginInputProps) => {
  return (
    <input
      type={field.type}
      {...register(field.name)}
      required
      className={
        "bg-transparent border-muted border-[1px] rounded-[8px] py-[10px] px-[12px] text-body outline-none text-accent w-full focus:border-primary"
      }
      placeholder={field.placeholder}
    />
  );
};
