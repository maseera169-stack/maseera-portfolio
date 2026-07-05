import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import gsap from "gsap";

/**
 * EnergyLines
 * Two hand-drawn-feeling golden currents, not laser beams — each one is a
 * gently wavering SVG path with a soft outer bloom, a bright core, and a
 * scatter of tiny sparks riding along it. They draw in from the left and
 * right edges toward the center, where Collision takes over.
 *
 * The root <svg> ref is forwarded so HeroScene's master timeline can fade
 * this exact element in/out at the right cues — no wrapper div needed.
 */
interface EnergyLinesProps {
  active: boolean;
  reducedMotion: boolean;
}

const EnergyLines = forwardRef<SVGSVGElement, EnergyLinesProps>(({ active, reducedMotion }, forwardedRef) => {
  const innerRef = useRef<SVGSVGElement>(null);
  useImperativeHandle(forwardedRef, () => innerRef.current as SVGSVGElement);

  useEffect(() => {
    if (!active || !innerRef.current) return;
    const root = innerRef.current;
    const left = root.querySelector<SVGPathElement>('[data-line="left"]');
    const right = root.querySelector<SVGPathElement>('[data-line="right"]');
    const sparks = root.querySelectorAll<SVGCircleElement>("[data-spark]");
    if (!left || !right) return;

    const setupPath = (path: SVGPathElement) => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    };
    setupPath(left);
    setupPath(right);

    if (reducedMotion) {
      gsap.set([left, right], { strokeDashoffset: 0 });
      return;
    }

    const tl = gsap.timeline();
    tl.to([left, right], {
      strokeDashoffset: 0,
      duration: 0.9,
      ease: "power2.inOut",
    });

    sparks.forEach((s, i) => {
      tl.fromTo(
        s,
        { opacity: 0, scale: 0.4 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.25,
          ease: "power1.out",
          repeat: -1,
          yoyo: true,
          repeatDelay: Math.random() * 0.4,
        },
        0.2 + i * 0.05
      );
    });

    return () => {
      tl.kill();
    };
  }, [active, reducedMotion]);

  return (
    <svg
      ref={innerRef}
      data-hero="energy-lines"
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <filter id="hero-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="hero-gold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="55%" stopColor="#FFD36E" />
          <stop offset="100%" stopColor="#FFF1C1" />
        </linearGradient>
      </defs>

      {/* Left current: drifts from off-screen left toward center */}
      <path
        data-line="left"
        d="M -40,470 C 260,430 420,530 620,480 S 780,430 800,450"
        fill="none"
        stroke="url(#hero-gold)"
        strokeWidth={3}
        strokeLinecap="round"
        filter="url(#hero-glow)"
      />
      {/* Right current: mirrored, from off-screen right */}
      <path
        data-line="right"
        d="M 1640,430 C 1340,470 1180,370 980,420 S 820,470 800,450"
        fill="none"
        stroke="url(#hero-gold)"
        strokeWidth={3}
        strokeLinecap="round"
        filter="url(#hero-glow)"
      />

      {/* Tiny sparks scattered along both currents */}
      {[
        [300, 450], [500, 500], [680, 465], [1300, 455], [1080, 400], [880, 430],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          data-spark
          cx={cx}
          cy={cy}
          r={2.2}
          fill="#FFF1C1"
          filter="url(#hero-glow)"
          opacity={0}
        />
      ))}
    </svg>
  );
});

EnergyLines.displayName = "EnergyLines";

export default EnergyLines;
