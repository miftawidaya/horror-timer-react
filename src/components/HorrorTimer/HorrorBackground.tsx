import { memo } from 'react';
import horrorBg from '@/assets/bg.jpg';
import { ANIMATION_DELAYS, TIMER_CONSTANTS } from '@/constants/timer';

/**
 * Horror-themed background component with fog and particle effects
 */
export const HorrorBackground = memo(() => {
  return (
    <>
      {/* Shaking Background */}
      <div
        className='absolute inset-0 animate-shake'
        style={{
          backgroundImage: `url(${horrorBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.4)',
        }}
        aria-hidden='true'
      />

      {/* Fog Overlay 1 */}
      <div className='absolute inset-0 animate-fog opacity-20' aria-hidden='true'>
        <div className='w-[200%] h-full bg-gradient-to-r from-transparent via-gray-400 to-transparent' />
      </div>

      {/* Fog Overlay 2 (delayed) */}
      <div
        className='absolute inset-0 animate-fog opacity-10'
        style={{ animationDelay: `${ANIMATION_DELAYS.FOG_DELAY}s` }}
        aria-hidden='true'
      >
        <div className='w-[200%] h-full bg-gradient-to-r from-transparent via-gray-300 to-transparent' />
      </div>

      {/* Vignette Effect */}
      <div
        className='absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black opacity-70'
        aria-hidden='true'
      />

      {/* Glowing Red Overlay */}
      <div className='absolute inset-0 bg-red-950/10 animate-pulse-glow' aria-hidden='true' />

      {/* Particle Effects */}
      {Array.from({ length: TIMER_CONSTANTS.PARTICLE_COUNT }, (_, i) => (
        <div
          key={i}
          className='absolute w-1 h-1 bg-red-500/30 rounded-full animate-float'
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${
              ANIMATION_DELAYS.PARTICLE_DELAY_MIN +
              Math.random() *
                (ANIMATION_DELAYS.PARTICLE_DELAY_MAX - ANIMATION_DELAYS.PARTICLE_DELAY_MIN)
            }s`,
            animationDuration: `${
              ANIMATION_DELAYS.PARTICLE_DURATION_MIN +
              Math.random() *
                (ANIMATION_DELAYS.PARTICLE_DURATION_MAX - ANIMATION_DELAYS.PARTICLE_DURATION_MIN)
            }s`,
          }}
          aria-hidden='true'
        />
      ))}
    </>
  );
});

HorrorBackground.displayName = 'HorrorBackground';
