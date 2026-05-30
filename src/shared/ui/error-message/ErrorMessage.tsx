import type { ApiError } from "src/entities/vacancy/api/types.ts";

interface ErrorMessageProps {
  error: ApiError;
  onRetry: () => void;
}

const ErrorMessage = ({ error, onRetry }: ErrorMessageProps) => {
  return (
    <div className="flex flex-col items-center gap-4 py-10">
      <p className="text-red-400 text-lg">{error.message}</p>
      <button
        onClick={onRetry}
        className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors"
      >
        Retry
      </button>
    </div>
  );
};

export default ErrorMessage;
