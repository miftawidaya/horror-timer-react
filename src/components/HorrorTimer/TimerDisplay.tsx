import { memo } from 'react';

interface TimerDisplayProps {
  /** Time in seconds to display */
  timeLeft: number;
  /** Formatted time string */
  formattedTime: string;
}

/**
 * Timer display component with horror-themed styling
 */
export const TimerDisplay = memo<TimerDisplayProps>(({ formattedTime }) => {
  return (
    <div className='mb-12'>
      <h1
        className='text-[12rem] md:text-[16rem] font-bold tracking-wider animate-flicker'
        style={{
          color: 'hsl(var(--horror-red))',
          textShadow: `
              0 0 20px rgba(255, 0, 0, 0.8),
              0 0 40px rgba(255, 0, 0, 0.6),
              0 0 60px rgba(255, 0, 0, 0.4),
              0 0 80px rgba(255, 0, 0, 0.2),
              2px 2px 4px rgba(0, 0, 0, 0.9)
            `,
          fontFamily: "'Courier New', monospace",
          letterSpacing: '0.1em',
          transform: 'scaleY(1.1)',
        }}
        aria-live='polite'
        aria-atomic='true'
      >
        {formattedTime}
      </h1>
    </div>
  );
});

TimerDisplay.displayName = 'TimerDisplay';
