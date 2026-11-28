export function useReveal(delay = 0) {
  return {
    initial: {
      opacity: 0,
      y: 80,
    },
    visibleOnce: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 900,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }
}
