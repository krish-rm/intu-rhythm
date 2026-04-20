// ============================================================================
// intu-rhythm — useAnimationFrame Hook
// requestAnimationFrame loop for 60fps Canvas rendering
// ============================================================================

import { useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook that calls a callback on every animation frame.
 * Provides high-precision elapsed time for smooth sine-wave calculations.
 *
 * @param callback - Function called with (elapsed time in seconds, delta time in seconds)
 * @param isRunning - Whether the animation loop should be active
 */
export function useAnimationFrame(
  callback: (elapsedSeconds: number, deltaSeconds: number) => void,
  isRunning: boolean
) {
  const requestRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const previousTimeRef = useRef<number>(0);
  const callbackRef = useRef(callback);

  // Keep callback ref current
  callbackRef.current = callback;

  const animate = useCallback((timestamp: number) => {
    if (!startTimeRef.current) {
      startTimeRef.current = timestamp;
      previousTimeRef.current = timestamp;
    }

    const elapsed = (timestamp - startTimeRef.current) / 1000;
    const delta = (timestamp - previousTimeRef.current) / 1000;
    previousTimeRef.current = timestamp;

    callbackRef.current(elapsed, delta);

    requestRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = 0;
      previousTimeRef.current = 0;
      requestRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isRunning, animate]);
}
