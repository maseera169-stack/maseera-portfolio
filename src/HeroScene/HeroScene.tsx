import React, { useRef } from "react";
import Background from "./Background";
import Fog from "./Fog";
import Lighting from "./Lighting";
import EnergyLines from "./EnergyLines";
import Collision from "./Collision";
import Portal from "./Portal";
import WelcomeText from "./WelcomeText";
import Character from "./Character";
import Particles from "./Particles";
import { useHeroTimeline } from "./useHeroTimeline";
import { useReducedMotion } from "./useReducedMotion";

export interface HeroSceneProps {
  /** The name shown inside the portal, e.g. "MASIRA'S WORLD". */
  name: string;
  eyebrow?: string;
  className?: string;
}

const PHASE_ORDER = ["black", "smoke", "energy", "collision", "portal", "text", "character", "ambient"];

/**
 * HeroScene
 * Scene 1: a cinematic fantasy-film open. 100vh, almost-black chamber,
 * dusty earthbound fog, two golden currents colliding into a living
 * portal, the page's title resolving inside it, and a silhouetted
 * character revealed at the end — all on one master timeline, with the
 * ambient layers (fog drift, portal rotation, dust) continuing forever.
 *
 * GSAP and Framer Motion are both regular npm dependencies here (see
 * package.json) — nothing is pulled from a CDN, so this scene, its
 * fonts, and its animation engine all work fully offline.
 */
const HeroScene: React.FC<HeroSceneProps> = ({ name, eyebrow, className = "" }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { phase, fogRef, energyRef } = useHeroTimeline(reducedMotion);

  const past = (target: string) => PHASE_ORDER.indexOf(phase) >= PHASE_ORDER.indexOf(target);

  return (
    <div
      ref={wrapperRef}
      className={`relative h-screen w-full overflow-hidden ${className}`}
      role="img"
      aria-label={`Cinematic opening scene revealing ${name}`}
    >
      <Background />
      <Lighting />

      {/* fogRef is the element the master timeline fades in at t=2s */}
      <div ref={fogRef} className="absolute inset-0">
        <Fog reducedMotion={reducedMotion} />
      </div>

      {/* energyRef is forwarded straight into EnergyLines' root <svg>,
          so the master timeline fades the exact element it draws into. */}
      <EnergyLines ref={energyRef} active={past("energy")} reducedMotion={reducedMotion} />

      <Collision active={past("collision")} reducedMotion={reducedMotion} shakeTarget={wrapperRef} />
      <Portal active={past("portal")} reducedMotion={reducedMotion} />
      <WelcomeText active={past("text")} eyebrow={eyebrow} name={name} />
      <Character active={past("character")} reducedMotion={reducedMotion} />
      <Particles active={past("collision")} reducedMotion={reducedMotion} />
    </div>
  );
};

export default HeroScene;
