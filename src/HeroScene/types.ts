/**
 * Shared types for the HeroScene component tree.
 * Keeping these in one place avoids prop-shape drift between siblings
 * that all need to agree on the same animation phases.
 */

/** Named beats from the brief's animation timeline (in seconds, from mount). */
export const HERO_TIMELINE = {
  blackStart: 0,
  smokeIn: 2,
  energyIn: 4,
  collision: 5,
  portalFormStart: 5,
  portalFormEnd: 7,
  textIn: 7,
  textSettled: 9,
  characterIn: 9,
  ambientForever: 10,
} as const;

export type HeroPhase =
  | "black"
  | "smoke"
  | "energy"
  | "collision"
  | "portal"
  | "text"
  | "character"
  | "ambient";

export interface PhaseProps {
  /** Whether the master GSAP timeline has reached/passed this component's cue. */
  active: boolean;
  /** True once the user's OS requests reduced motion; components should skip to their resting state. */
  reducedMotion: boolean;
}
