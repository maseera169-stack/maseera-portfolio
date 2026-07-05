import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HERO_TIMELINE, HeroPhase } from "./types";

/**
 * useHeroTimeline
 * Owns the single master timeline that sequences fog-in, energy-lines-in,
 * and text-in fades (the parts that are cleanly "fade a layer on at time
 * T"). Collision, Portal, and Character run their *own* internal GSAP
 * timelines (triggered by the `active` prop once their phase is reached)
 * because their animations are more than a simple opacity fade and read
 * more clearly kept local to the component that owns those DOM nodes.
 *
 * Returns the current phase plus refs for the layers this hook directly
 * animates, so HeroScene can wire them to the right elements.
 */
export function useHeroTimeline(reducedMotion: boolean) {
  const [phase, setPhase] = useState<HeroPhase>("black");
  const fogRef = useRef<HTMLDivElement>(null);
  const energyRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setPhase("ambient");
      if (fogRef.current) gsap.set(fogRef.current, { opacity: 0.4 });
      if (energyRef.current) gsap.set(energyRef.current, { opacity: 0 });
      return;
    }

    const tl = gsap.timeline();

    // Both layers start fully invisible — the timeline below reveals
    // them on cue.
    gsap.set([fogRef.current, energyRef.current], { opacity: 0 });

    tl.call(() => setPhase("black"), undefined, HERO_TIMELINE.blackStart);

    tl.to(
      fogRef.current,
      { opacity: 0.6, duration: 2.5, ease: "power1.out" },
      HERO_TIMELINE.smokeIn
    ).call(() => setPhase("smoke"), undefined, HERO_TIMELINE.smokeIn);

    tl.to(
      energyRef.current,
      { opacity: 1, duration: 0.4, ease: "power1.out" },
      HERO_TIMELINE.energyIn
    ).call(() => setPhase("energy"), undefined, HERO_TIMELINE.energyIn);

    tl.call(() => setPhase("collision"), undefined, HERO_TIMELINE.collision);

    // Energy lines hand off their glow to the portal and fade out just
    // after collision, once the portal's own glow has taken over.
    tl.to(
      energyRef.current,
      { opacity: 0, duration: 0.6, ease: "power1.in" },
      HERO_TIMELINE.collision + 0.3
    );

    tl.call(() => setPhase("portal"), undefined, HERO_TIMELINE.portalFormStart);
    tl.call(() => setPhase("text"), undefined, HERO_TIMELINE.textIn);
    tl.call(() => setPhase("character"), undefined, HERO_TIMELINE.characterIn);
    tl.call(() => setPhase("ambient"), undefined, HERO_TIMELINE.ambientForever);

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

  return { phase, fogRef, energyRef };
}
