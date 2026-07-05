import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Portal
 * The collision's energy resolves into a ring. It expands from a point to
 * its full size once (portalFormStart -> portalFormEnd), then rotates
 * slowly forever. The edge is built from many small arcs/particles rather
 * than a single stroke, so it reads as "alive" rather than a static ring.
 */
interface PortalProps {
  active: boolean;
  reducedMotion: boolean;
}

const EDGE_POINTS = 48;

const Portal: React.FC<PortalProps> = ({ active, reducedMotion }) => {
  const groupRef = useRef<SVGGElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (!active || !groupRef.current) return;
    const group = groupRef.current;
    const edgeDots = group.querySelectorAll<SVGCircleElement>("[data-edge]");

    if (reducedMotion) {
      gsap.set(group, { scale: 1, opacity: 1, transformOrigin: "50% 50%" });
      return;
    }

    const tl = gsap.timeline();

    // Expand: small -> large, ~2s to match portalFormStart -> portalFormEnd
    tl.fromTo(
      group,
      { scale: 0.05, opacity: 0, transformOrigin: "800px 450px" },
      { scale: 1, opacity: 1, duration: 2, ease: "power3.out" }
    );

    // Edge dots flicker in with a slight stagger for a "coming alive" feel
    tl.fromTo(
      edgeDots,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, stagger: { each: 0.015, from: "random" } },
      0.4
    );

    // Continuous rotation kicks off once the ring has finished forming,
    // and runs forever after — this tween is intentionally outside the
    // finite `tl` above.
    const rotation = gsap.to(group, {
      rotation: 360,
      duration: 40,
      ease: "none",
      repeat: -1,
      transformOrigin: "800px 450px",
      paused: true,
    });
    tl.call(() => rotation.play());

    return () => {
      tl.kill();
      rotation.kill();
    };
  }, [active, reducedMotion]);

  return (
    <svg
      data-hero="portal"
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1600 900"
      aria-hidden="true"
    >
      <defs>
        <filter id="portal-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <radialGradient id="portal-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3a2a15" stopOpacity="0.55" />
          <stop offset="70%" stopColor="#1a1208" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g ref={groupRef} opacity={0}>
        <circle cx={800} cy={450} r={150} fill="url(#portal-core)" />
        <circle
          ref={ringRef}
          cx={800}
          cy={450}
          r={150}
          fill="none"
          stroke="#D4AF37"
          strokeWidth={1.5}
          filter="url(#portal-glow)"
        />
        {Array.from({ length: EDGE_POINTS }).map((_, i) => {
          const angle = (i / EDGE_POINTS) * Math.PI * 2;
          const r = 150 + (i % 3 === 0 ? 4 : -2);
          const cx = 800 + Math.cos(angle) * r;
          const cy = 450 + Math.sin(angle) * r;
          const colors = ["#D4AF37", "#FFD36E", "#FFF1C1"];
          return (
            <circle
              key={i}
              data-edge
              cx={cx}
              cy={cy}
              r={i % 5 === 0 ? 2.4 : 1.2}
              fill={colors[i % colors.length]}
              opacity={0}
              filter="url(#portal-glow)"
            />
          );
        })}
      </g>
    </svg>
  );
};

export default Portal;
