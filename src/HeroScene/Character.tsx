import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Character
 * A silhouette, facing away from the viewer, placed on the right third of
 * the frame. It only ever fades in and idles — no walk cycle, no gesture.
 * The shape below is a placeholder cloaked-figure silhouette; swap the
 * `<path>` `d` for your real character art (an SVG cutout or a PNG mask)
 * without touching the animation logic.
 */
interface CharacterProps {
  active: boolean;
  reducedMotion: boolean;
}

const Character: React.FC<CharacterProps> = ({ active, reducedMotion }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || !rootRef.current) return;
    const el = rootRef.current;

    if (reducedMotion) {
      gsap.set(el, { opacity: 0.95, y: 0 });
      return;
    }

    const tl = gsap.timeline();
    tl.fromTo(
      el,
      { opacity: 0, y: 14, filter: "blur(6px)" },
      { opacity: 0.95, y: 0, filter: "blur(0px)", duration: 2.2, ease: "power2.out" }
    );

    // Atmospheric idle only: a near-imperceptible breathing sway, forever.
    const idle = gsap.to(el, {
      y: "+=6",
      duration: 6,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      paused: true,
    });
    tl.call(() => idle.play());

    return () => {
      tl.kill();
      idle.kill();
    };
  }, [active, reducedMotion]);

  return (
    <div
      ref={rootRef}
      data-hero="character"
      className="pointer-events-none absolute bottom-0 right-[8%] h-[78%] w-[26%] opacity-0"
      aria-hidden="true"
    >
      <svg viewBox="0 0 300 700" className="h-full w-full" preserveAspectRatio="xMidYMax meet">
        <defs>
          <linearGradient id="char-fade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.98" />
          </linearGradient>
        </defs>
        {/* Placeholder cloaked-figure silhouette, back to viewer */}
        <path
          d="M150,60
             C 190,60 210,95 208,135
             C 235,150 250,190 246,240
             L 240,420
             C 255,470 258,560 250,650
             C 250,670 235,680 210,682
             L 90,682
             C 65,680 50,670 50,650
             C 42,560 45,470 60,420
             L 54,240
             C 50,190 65,150 92,135
             C 90,95 110,60 150,60 Z"
          fill="url(#char-fade)"
        />
        {/* Subtle rim-light edge to sell volumetric backlight from Portal/Lighting */}
        <path
          d="M208,135 C 235,150 250,190 246,240 L 240,420"
          fill="none"
          stroke="#C2A27C"
          strokeOpacity={0.18}
          strokeWidth={3}
        />
      </svg>
    </div>
  );
};

export default Character;
