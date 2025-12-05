import { memo, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TIMER_CONSTANTS } from '@/constants/timer';
import type { TimerActions } from '@/types/timer';

interface TimerControlsProps extends TimerActions {
  /** Current minutes value */
  minutes: number;
  /** Callback when minutes change */
  onMinutesChange: (minutes: number) => void;
  /** Current time left in seconds */
  timeLeft: number;
  /** Whether timer is running */
  isRunning: boolean;
}

/**
 * Timer controls component for setting minutes and controlling timer
 */
export const TimerControls = memo<TimerControlsProps>(
  ({ minutes, onMinutesChange, timeLeft, isRunning, startTimer, resetTimer }) => {
    const [localMinutes, setLocalMinutes] = useState<string>(minutes.toString());

    const handleMinutesChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setLocalMinutes(value);
        const numValue = Number.parseInt(value, 10);
        if (!Number.isNaN(numValue) && numValue > 0) {
          onMinutesChange(numValue);
        }
      },
      [onMinutesChange]
    );

    const handleStart = useCallback(() => {
      const numMinutes = Number.parseInt(localMinutes, 10);
      if (!Number.isNaN(numMinutes) && numMinutes > 0) {
        startTimer(numMinutes);
      }
    }, [localMinutes, startTimer]);

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
          handleStart();
        }
      },
      [handleStart]
    );

    const handleStartClick = useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        handleStart();
      },
      [handleStart]
    );

    const handleResetClick = useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        resetTimer();
      },
      [resetTimer]
    );

    return (
      <div className='flex flex-col items-center gap-6 animate-float'>
        <div className='flex items-center gap-4'>
          <label
            htmlFor='minutes-input'
            className='text-xl text-foreground font-medium'
            style={{
              textShadow: '0 0 10px rgba(255, 0, 0, 0.5)',
            }}
          >
            Minutes:
          </label>
          <Input
            id='minutes-input'
            type='number'
            min={TIMER_CONSTANTS.MIN_MINUTES}
            max={TIMER_CONSTANTS.MAX_MINUTES}
            value={localMinutes}
            onChange={handleMinutesChange}
            onKeyDown={handleKeyDown}
            className='w-24 text-xl text-center bg-background/80 border-2 border-primary/50 focus:border-primary text-foreground'
            style={{
              boxShadow: '0 0 20px rgba(255, 0, 0, 0.3)',
            }}
            aria-label='Timer minutes'
            aria-describedby='minutes-description'
          />
        </div>
        <span id='minutes-description' className='sr-only'>
          Enter number of minutes between {TIMER_CONSTANTS.MIN_MINUTES} and{' '}
          {TIMER_CONSTANTS.MAX_MINUTES}
        </span>

        <div className='flex gap-4'>
          <Button
            onClick={handleStartClick}
            className='px-8 py-6 text-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground border-2 border-primary/50 transition-all duration-300'
            style={{
              boxShadow: '0 0 30px rgba(255, 0, 0, 0.5)',
              textShadow: '0 0 10px rgba(0, 0, 0, 0.8)',
            }}
            aria-label='Start timer'
          >
            START
          </Button>

          {timeLeft > 0 && (
            <Button
              onClick={handleResetClick}
              className='px-8 py-6 text-xl font-bold bg-secondary/50 hover:bg-secondary text-secondary-foreground border-2 border-border transition-all duration-300'
              style={{
                boxShadow: '0 0 20px rgba(255, 0, 0, 0.3)',
              }}
              aria-label='Reset timer'
            >
              RESET
            </Button>
          )}
        </div>

        {!isRunning && timeLeft === 0 && (
          <p
            className='text-muted-foreground text-sm mt-4 animate-pulse'
            style={{
              textShadow: '0 0 5px rgba(255, 0, 0, 0.3)',
            }}
          >
            Set the minutes and click START
          </p>
        )}
      </div>
    );
  }
);

TimerControls.displayName = 'TimerControls';
