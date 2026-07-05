import React from "react";

/**
 * Background
 * The ancient-chamber base layer. Almost pure black (#050505) with a soft
 * radial vignette so the edges recede and everything else in the scene
 * reads as suspended in darkness rather than sitting on a flat rectangle.
 */
const Background: React.FC = () => {
  return (
    <div
      data-hero="background"
      className="absolute inset-0 -z-10"
      style={{ backgroundColor: "#050505" }}
      aria-hidden="true"
    >
      {/* Vignette: darker at the corners/edges, a hair lighter at center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, rgba(20,16,12,0.35) 0%, rgba(5,5,5,0.6) 55%, rgba(0,0,0,0.95) 100%)",
        }}
      />
      {/* Faint warm floor glow, as if firelight is coming from below the frame */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{
          background:
            "linear-gradient(to top, rgba(140,106,62,0.06) 0%, rgba(140,106,62,0) 100%)",
        }}
      />
    </div>
  );
};

export default Background;
