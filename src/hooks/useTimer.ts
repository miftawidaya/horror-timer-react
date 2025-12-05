import { useState, useEffect, useRef, useCallback } from 'react';
import type { UseTimerReturn, TimerConfig } from '@/types/timer';
import { TIMER_CONSTANTS } from '@/constants/timer';

/**
 * Custom hook for managing timer state and logic
 *
 * @param config - Timer configuration options
 * @returns Timer state and actions
 *
 * @example
 * ```tsx
 * const { timeLeft, isRunning, startTimer, togglePause, resetTimer, formatTime } = useTimer({
 *   initialMinutes: 5,
 *   minMinutes: 1,
 *   maxMinutes: 99,
 * });
 * ```
 */
export const useTimer = (config: TimerConfig = {}): UseTimerReturn => {
  const { minMinutes = TIMER_CONSTANTS.MIN_MINUTES, maxMinutes = TIMER_CONSTANTS.MAX_MINUTES } =
    config;

  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup interval on unmount or when timer stops
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setShowControls(true);
            return 0;
          }
          return prev - 1;
        });
      }, TIMER_CONSTANTS.INTERVAL_MS);
    } else if (!isRunning && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning, timeLeft]);

  /**
   * Start the timer with specified minutes
   */
  const startTimer = useCallback(
    (minutes: number) => {
      const clampedMinutes = Math.max(minMinutes, Math.min(maxMinutes, minutes));
      if (clampedMinutes > 0) {
        setTimeLeft(clampedMinutes * 60);
        setIsRunning(true);
        setShowControls(false);
      }
    },
    [minMinutes, maxMinutes]
  );

  /**
   * Toggle pause/resume state
   */
  const togglePause = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  /**
   * Reset timer to initial state
   */
  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(0);
    setShowControls(true);
  }, []);

  /**
   * Format seconds to MM:SS string format
   */
  const formatTime = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  return {
    timeLeft,
    isRunning,
    showControls,
    startTimer,
    togglePause,
    resetTimer,
    formatTime,
  };
};
