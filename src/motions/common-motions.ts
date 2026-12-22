const transition = {
  duration: 0.4,
  ease: "easeOut",
  staggerChildren: 0.06,
};

export const commonMotion = {
  start: {
    opacity: 0,
    translateY: 12,
  },
  end: {
    opacity: 1,
    translateY: 0,
    transition,
  },
};

export const staggerMotion = {
  start: {
    opacity: 0,
    translateY: 12,
  },
  end: {
    opacity: 1,
    translateY: 0,
    transition,
  },
};
