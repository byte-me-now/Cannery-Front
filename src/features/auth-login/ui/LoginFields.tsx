import { useLoginForm } from "../lib/useLoginForm.ts";
import { formFields } from "../model/formFields.ts";
import { LoginInput } from "./LoginInput";

export const LoginFields = () => {
  const { register } = useLoginForm();

  return (
    <>
      {formFields.map((field) => (
        <LoginInput
          key={field.name}
          name={field.name}
          type={field.type}
          placeholder={field.placeholder}
          register={register}
        />
      ))}
    </>
  );
};
