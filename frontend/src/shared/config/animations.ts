export const overlayAnimation = {
  initial: { opacity: 0 },

  animate: { opacity: 1 },

  exit: { opacity: 0 },
};

export const modalAnimation = {
  initial: {
    opacity: 0,
    scale: 0.95,
    y: 10,
  },

  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
  },

  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
  },
};
