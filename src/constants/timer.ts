/**
 * Timer-related constants
 */

export const TIMER_CONSTANTS = {
  /** Default initial minutes */
  DEFAULT_MINUTES: 5,
  /** Minimum allowed minutes */
  MIN_MINUTES: 1,
  /** Maximum allowed minutes */
  MAX_MINUTES: 99,
  /** Interval duration in milliseconds */
  INTERVAL_MS: 1000,
  /** Number of particles for visual effects */
  PARTICLE_COUNT: 20,
} as const;

export const ANIMATION_DELAYS = {
  /** Fog animation delay in seconds */
  FOG_DELAY: 10,
  /** Particle animation delay range in seconds */
  PARTICLE_DELAY_MIN: 0,
  PARTICLE_DELAY_MAX: 6,
  /** Particle animation duration range in seconds */
  PARTICLE_DURATION_MIN: 4,
  PARTICLE_DURATION_MAX: 8,
} as const;
