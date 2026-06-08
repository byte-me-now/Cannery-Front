import { AnimatePresence, motion } from "framer-motion";
import {
  modalAnimation,
  overlayAnimation,
} from "src/shared/config/animations.ts";
import { X } from "lucide-react";
import * as React from "react";
import { useEscapeClose } from "src/shared/lib/hooks/useKeyDown/useEscapeClose.ts";

interface ModalProps {
  isOpen: boolean;
  close: () => void;
  children: React.ReactNode;
}

const Modal = ({ isOpen, close, children }: ModalProps) => {
  useEscapeClose(isOpen, close);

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
              className="w-full max-w-sm sm:max-w-md rounded-2xl border border-white/10 bg-surface p-6 relative"
              onClick={(e) => e.stopPropagation()}
              {...modalAnimation}
            >
              <button
                onClick={close}
                className={"text-accent absolute right-3 top-3"}
              >
                <X />
              </button>
              {children}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Modal;
