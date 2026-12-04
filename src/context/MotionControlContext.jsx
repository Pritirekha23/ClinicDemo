import { createContext, useContext, useEffect, useState } from 'react';

const MotionControlContext = createContext({
  isMotionPaused: false,
  toggleMotion: () => {},
  prefersReducedMotion: false,
});

/**
 * Provides a global pause/play toggle for persistent ambient animations
 * (WCAG 2.2.2) while automatically honoring the user's OS reduced-motion setting.
 */
export function MotionControlProvider({ children }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const isMotionPaused = prefersReducedMotion || userPaused;

  const toggleMotion = () => {
    setUserPaused((prev) => !prev);
  };

  return (
    <MotionControlContext.Provider
      value={{ isMotionPaused, userPaused, toggleMotion, prefersReducedMotion }}
    >
      {children}
    </MotionControlContext.Provider>
  );
}

export function useMotionControl() {
  return useContext(MotionControlContext);
}
