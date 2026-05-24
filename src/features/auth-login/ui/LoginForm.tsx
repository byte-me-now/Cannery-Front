import Spinner from "src/shared/ui/spinner/Spinner";
import { useLoginForm } from "src/features/auth-login/lib/useLoginForm.ts";
import { formFields } from "src/features/auth-login/model/formFields.ts";

const LoginForm = () => {
  const { register, isSubmitting, onSubmit } = useLoginForm();

  return (
    <form onSubmit={onSubmit} className={"flex flex-col gap-4 mt-8"}>
      {formFields.map((field) => (
        <input
          key={field.name}
          type={field.type}
          {...register(field.name)}
          required
          className={
            "bg-transparent border-muted border-[1px] rounded-[8px] py-[10px] px-[12px] text-body outline-none text-accent w-full focus:border-primary"
          }
          placeholder={field.placeholder}
        />
      ))}

      <button
        type={"submit"}
        className={
          "w-full h-8 bg-primary text-accent text-center flex items-center justify-center rounded-[8px]"
        }
        disabled={isSubmitting}
      >
        {isSubmitting ? <Spinner visible={isSubmitting} /> : "Sign in"}
      </button>
    </form>
  );
};

export default LoginForm;
