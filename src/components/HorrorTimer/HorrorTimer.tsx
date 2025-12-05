import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { useTimer } from '@/hooks/useTimer';
import { TIMER_CONSTANTS } from '@/constants/timer';
import { TimerDisplay } from './TimerDisplay';
import { TimerControls } from './TimerControls';
import { HorrorBackground } from './HorrorBackground';

/**
 * Main Horror Timer component
 *
 * A professional horror-themed countdown timer with visual effects
 *
 * @example
 * ```tsx
 * <HorrorTimer />
 * ```
 */
export const HorrorTimer = () => {
  const [minutes, setMinutes] = useState<number>(TIMER_CONSTANTS.DEFAULT_MINUTES);
  const { timeLeft, isRunning, showControls, startTimer, togglePause, resetTimer, formatTime } =
    useTimer({
      initialMinutes: TIMER_CONSTANTS.DEFAULT_MINUTES,
      minMinutes: TIMER_CONSTANTS.MIN_MINUTES,
      maxMinutes: TIMER_CONSTANTS.MAX_MINUTES,
    });

  const handleStartTimer = useCallback(
    (mins: number) => {
      startTimer(mins);
    },
    [startTimer]
  );

  const handleMinutesChange = useCallback((mins: number) => {
    setMinutes(mins);
  }, []);

  const formattedTime = formatTime(timeLeft);

  return (
    <main className='relative w-full h-screen overflow-hidden' aria-label='Horror Timer'>
      <HorrorBackground />

      {/* Pause/Resume Button */}
      {!showControls && (
        <div className='absolute top-8 right-8 z-20'>
          <Button
            onClick={togglePause}
            className='px-8 py-6 text-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground border-2 border-primary/50 transition-all duration-300'
            style={{
              boxShadow: '0 0 30px rgba(255, 0, 0, 0.5)',
              textShadow: '0 0 10px rgba(0, 0, 0, 0.8)',
            }}
            aria-label={isRunning ? 'Pause timer' : 'Resume timer'}
          >
            {isRunning ? 'PAUSE' : 'RESUME'}
          </Button>
        </div>
      )}

      {/* Content Container */}
      <div className='relative z-10 flex flex-col items-center justify-center h-full'>
        <TimerDisplay timeLeft={timeLeft} formattedTime={formattedTime} />

        {/* Controls */}
        {showControls && (
          <TimerControls
            minutes={minutes}
            onMinutesChange={handleMinutesChange}
            timeLeft={timeLeft}
            isRunning={isRunning}
            startTimer={handleStartTimer}
            togglePause={togglePause}
            resetTimer={resetTimer}
          />
        )}
      </div>
    </main>
  );
};
