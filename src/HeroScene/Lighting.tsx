import React from "react";

/**
 * Lighting
 * Pure CSS volumetric light — a few soft, dim golden shafts falling from
 * above. Not tied to the GSAP timeline: it's ambient set-dressing that's
 * present at low intensity throughout, so it never competes for attention
 * with the energy lines, collision, or portal.
 */
const Lighting: React.FC = () => {
  return (
    <div data-hero="lighting" className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -top-1/4 left-1/2 h-[140%] w-[60%] -translate-x-1/2"
        style={{
          background:
            "linear-gradient(180deg, rgba(212,175,55,0.05) 0%, rgba(212,175,55,0.02) 35%, transparent 70%)",
          transform: "rotate(2deg)",
          mixBlendMode: "screen",
        }}
      />
      <div
        className="absolute -top-1/4 left-[38%] h-[130%] w-[18%] -translate-x-1/2"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,211,110,0.04) 0%, transparent 65%)",
          transform: "rotate(-6deg)",
          mixBlendMode: "screen",
        }}
      />
      <div
        className="absolute -top-1/4 left-[64%] h-[130%] w-[16%] -translate-x-1/2"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,211,110,0.035) 0%, transparent 60%)",
          transform: "rotate(7deg)",
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
};

export default Lighting;
