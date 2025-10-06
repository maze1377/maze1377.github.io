import { ANIMATION_CONSTANTS } from './constants';

export const fadeInUp = {
  initial: { opacity: 0, y: ANIMATION_CONSTANTS.OFFSET.MEDIUM },
  animate: { opacity: 1, y: 0 },
  transition: { duration: ANIMATION_CONSTANTS.DURATION.NORMAL },
} as const;

export const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
} as const;

export const floatingAnimation = {
  y: [0, -10, 0],
};

export const floatingTransition = {
  duration: 3,
  repeat: Infinity,
  ease: 'easeInOut',
} as const;
