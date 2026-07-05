import React from "react";
import { motion } from "framer-motion";

/**
 * WelcomeText
 * Sits inside the portal. Framer Motion (rather than GSAP) here on
 * purpose — this is a simple, declarative fade + rise, and it's the one
 * piece of the scene a future content edit (changing the name/copy) is
 * most likely to touch, so it stays in the more readable, prop-driven tool.
 *
 * Font note: Cinzel (display) + Cormorant Garamond (support) are loaded
 * as npm packages (@fontsource) in index.tsx rather than a Google Fonts
 * <link>, so the whole scene — GSAP included — works fully offline.
 */
interface WelcomeTextProps {
  active: boolean;
  eyebrow?: string;
  name: string;
}

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.25, delayChildren: 0.1 },
  },
};

const line = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
};

const WelcomeText: React.FC<WelcomeTextProps> = ({ active, eyebrow = "WELCOME TO", name }) => {
  return (
    <motion.div
      data-hero="welcome-text"
      className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
      initial="hidden"
      animate={active ? "show" : "hidden"}
      variants={container}
    >
      <motion.span
        variants={line}
        className="mb-3 text-[0.85rem] font-medium uppercase tracking-[0.35em]"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          color: "#F7F2E8",
          opacity: 0.85,
        }}
      >
        {eyebrow}
      </motion.span>
      <motion.h1
        variants={line}
        className="text-4xl sm:text-5xl md:text-6xl"
        style={{
          fontFamily: "'Cinzel', serif",
          color: "#F7F2E8",
          letterSpacing: "0.04em",
          textShadow: "0 0 18px rgba(212,175,55,0.35), 0 0 42px rgba(212,175,55,0.15)",
        }}
      >
        {name}
      </motion.h1>
    </motion.div>
  );
};

export default WelcomeText;
