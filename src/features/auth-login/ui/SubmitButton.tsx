import Spinner from "src/shared/ui/spinner/Spinner";

type SubmitButtonProps = {
  isSubmitting: boolean;
};

export const SubmitButton = ({ isSubmitting }: SubmitButtonProps) => {
  return (
    <button
      type="submit"
      className="w-full h-8 bg-primary text-accent text-center flex items-center justify-center rounded-[8px]"
      disabled={isSubmitting}
    >
      {isSubmitting ? <Spinner visible={isSubmitting} size={20} /> : "Sign in"}
    </button>
  );
};
