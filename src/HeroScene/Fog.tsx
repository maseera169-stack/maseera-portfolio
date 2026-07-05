import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Fog
 * Earthy dust, not grey smoke. Soft blurred blobs anchored to the bottom
 * corners that drift extremely slowly and never fully cross into the
 * center, so the middle of the frame stays clear for the energy lines,
 * the portal, and the text that will occupy it.
 *
 * Fades in on cue (smokeIn), then drifts forever at low speed.
 */
interface FogProps {
  reducedMotion: boolean;
}

// NOTE ON OPACITY: this component's root is intentionally always fully
// "on" — the fade-in at `smokeIn` (2s) is owned by HeroScene, which wraps
// this component in the element it fades via the master timeline. Baking
// a second opacity toggle in here would fight that fade.

const PLUMES = [
  { color: "#2A1F16", left: "-10%", bottom: "-20%", size: 620, delay: 0 },
  { color: "#5A4633", left: "78%", bottom: "-25%", size: 560, delay: 0.4 },
  { color: "#8C6A3E", left: "8%", bottom: "-10%", size: 420, delay: 0.8 },
  { color: "#C2A27C", left: "62%", bottom: "-5%", size: 360, delay: 1.1 },
  { color: "#5A4633", left: "35%", bottom: "-30%", size: 520, delay: 0.6 },
];

const Fog: React.FC<FogProps> = ({ reducedMotion }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const plumes = rootRef.current.querySelectorAll<HTMLDivElement>("[data-plume]");

    const drifts: gsap.core.Tween[] = [];
    plumes.forEach((plume, i) => {
      if (reducedMotion) {
        gsap.set(plume, { opacity: 0.35 });
        return;
      }
      // Perpetual, extremely slow drift — never a hard loop-snap, always eased.
      const t = gsap.to(plume, {
        x: i % 2 === 0 ? "+=60" : "-=60",
        y: "-=30",
        duration: 26 + i * 4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      drifts.push(t);
    });

    return () => drifts.forEach((t) => t.kill());
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      data-hero="fog"
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {PLUMES.map((p, i) => (
        <div
          key={i}
          data-plume
          className="absolute rounded-full"
          style={{
            left: p.left,
            bottom: p.bottom,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, ${p.color}66 0%, ${p.color}22 45%, transparent 75%)`,
            filter: "blur(40px)",
          }}
        />
      ))}
    </div>
  );
};

export default Fog;
