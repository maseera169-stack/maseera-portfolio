import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Collision
 * The single instant the two currents meet. Deliberately small: a flash,
 * a burst of golden sparks, a subtle screen shake on the whole scene
 * wrapper (passed in via `shakeTarget`), and a glow that hands off
 * directly into the portal's seed. No shockwave, no big explosion.
 */
interface CollisionProps {
  active: boolean;
  reducedMotion: boolean;
  /** Ref to the outer scene wrapper, used for the tiny screen shake. */
  shakeTarget: React.RefObject<HTMLDivElement>;
}

const SPARK_COUNT = 14;

const Collision: React.FC<CollisionProps> = ({ active, reducedMotion, shakeTarget }) => {
  const rootRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!active || !rootRef.current) return;
    const root = rootRef.current;
    const flash = root.querySelector<SVGCircleElement>("[data-flash]");
    const glow = root.querySelector<SVGCircleElement>("[data-glow]");
    const sparks = root.querySelectorAll<SVGCircleElement>("[data-cspark]");

    if (reducedMotion) {
      gsap.set(glow, { opacity: 0.6, scale: 1 });
      return;
    }

    const tl = gsap.timeline();

    tl.to(flash, { opacity: 1, scale: 1.4, duration: 0.08, ease: "power1.out" })
      .to(flash, { opacity: 0, scale: 2.2, duration: 0.35, ease: "power2.out" }, ">-0.02")
      .fromTo(glow, { opacity: 0, scale: 0.6 }, { opacity: 0.8, scale: 1, duration: 0.5, ease: "power2.out" }, 0);

    sparks.forEach((s, i) => {
      const angle = (i / SPARK_COUNT) * Math.PI * 2;
      const dist = 40 + Math.random() * 50;
      tl.fromTo(
        s,
        { opacity: 1, x: 0, y: 0, scale: 1 },
        {
          opacity: 0,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          scale: 0.2,
          duration: 0.5 + Math.random() * 0.3,
          ease: "power2.out",
        },
        0.05
      );
    });

    if (shakeTarget.current) {
      tl.to(
        shakeTarget.current,
        {
          x: 2,
          y: -1,
          duration: 0.045,
          repeat: 5,
          yoyo: true,
          ease: "power1.inOut",
          clearProps: "x,y",
        },
        0
      );
    }

    return () => {
      tl.kill();
    };
  }, [active, reducedMotion, shakeTarget]);

  return (
    <svg
      ref={rootRef}
      data-hero="collision"
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1600 900"
      aria-hidden="true"
    >
      <defs>
        <filter id="collision-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Sharp instant flash */}
      <circle data-flash cx={800} cy={450} r={18} fill="#FFF1C1" opacity={0} filter="url(#collision-glow)" />
      {/* Lingering handoff glow into the portal */}
      <circle data-glow cx={800} cy={450} r={34} fill="#D4AF37" opacity={0} filter="url(#collision-glow)" />

      {Array.from({ length: SPARK_COUNT }).map((_, i) => (
        <circle
          key={i}
          data-cspark
          cx={800}
          cy={450}
          r={2}
          fill="#FFD36E"
          opacity={0}
          filter="url(#collision-glow)"
        />
      ))}
    </svg>
  );
};

export default Collision;
