/**
 * Timer-related type definitions
 */

export interface TimerState {
  /** Current time remaining in seconds */
  timeLeft: number;
  /** Whether the timer is currently running */
  isRunning: boolean;
  /** Whether controls should be shown */
  showControls: boolean;
}

export interface TimerActions {
  /** Start the timer with specified minutes */
  startTimer: (minutes: number) => void;
  /** Toggle pause/resume */
  togglePause: () => void;
  /** Reset timer to initial state */
  resetTimer: () => void;
}

export interface UseTimerReturn extends TimerState, TimerActions {
  /** Format time in MM:SS format */
  formatTime: (seconds: number) => string;
}

export interface TimerConfig {
  /** Initial minutes value */
  initialMinutes?: number;
  /** Minimum allowed minutes */
  minMinutes?: number;
  /** Maximum allowed minutes */
  maxMinutes?: number;
}
