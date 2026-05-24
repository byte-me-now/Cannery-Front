import { useAuthModalStore } from "src/features/auth-login/model/store.ts";
import { AnimatePresence, motion } from "framer-motion";
import {
  overlayAnimation,
  modalAnimation,
} from "src/shared/config/animations.ts";
import { X } from "lucide-react";
import LoginForm from "src/features/auth-login/ui/LoginForm.tsx";
import { useEffect } from "react";

const AuthLogin = () => {
  const { isOpen, close } = useAuthModalStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
      }
    };

    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center"
            onClick={close}
            {...overlayAnimation}
          >
            <motion.div
              className="w-full max-w-md rounded-2xl border border-white/10 bg-surface px-6 py-3 relative"
              onClick={(e) => e.stopPropagation()}
              {...modalAnimation}
            >
              <button
                onClick={close}
                className={"text-accent absolute right-3 top-1"}
              >
                <X />
              </button>
              <h2 className={"text-h2 text-accent text-center"}>Sign in</h2>

              <LoginForm />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AuthLogin;
