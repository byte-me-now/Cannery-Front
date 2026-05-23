import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import Spinner from "src/shared/ui/spinner/Spinner";

interface LoginForm {
  email: string;
  password: string;
}

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginForm>();

  const onSubmit: SubmitHandler<LoginForm> = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.error("Invalid credentials");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={"flex flex-col gap-4 mt-8"}
    >
      <input
        type="email"
        {...register("email")}
        required
        className={
          "bg-transparent border-muted border-[1px] rounded-[8px] py-[10px] px-[12px] text-body outline-none text-accent w-full focus:border-primary"
        }
        placeholder={"Email"}
      />
      <input
        type="password"
        required
        className={
          "bg-transparent border-muted border-[1px] rounded-[8px] py-[10px] px-[12px] text-body outline-none text-accent w-full focus:border-primary"
        }
        placeholder={"Password"}
      />

      <button
        type={"submit"}
        {...register("password")}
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
