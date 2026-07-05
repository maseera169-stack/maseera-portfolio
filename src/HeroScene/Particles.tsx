import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Particles
 * Fine ambient motes — canvas-based so we can render a few hundred without
 * touching the DOM per-particle. Used for: sparks along the energy lines,
 * the collision burst, the portal's living edge, and the slow perpetual
 * dust that keeps the whole scene feeling alive after everything settles.
 *
 * This component only renders the *ambient, forever* layer. Collision and
 * portal-edge particles are drawn locally inside those components so their
 * timing stays tightly coupled to their own animations.
 */
interface ParticlesProps {
  active: boolean;
  reducedMotion: boolean;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  hue: string;
  alpha: number;
}

const COLORS = ["#C2A27C", "#8C6A3E", "#FFD36E"];

const Particles: React.FC<ParticlesProps> = ({ active, reducedMotion }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motesRef = useRef<Mote[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.clientWidth * devicePixelRatio;
      canvas.height = canvas.clientHeight * devicePixelRatio;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = reducedMotion ? 0 : 60;
    motesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.06,
      vy: -Math.random() * 0.12 - 0.02,
      hue: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.15,
    }));

    const tick = () => {
      ctx.save();
      ctx.scale(devicePixelRatio, devicePixelRatio);
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

      if (active) {
        for (const m of motesRef.current) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -10) m.y = canvas.clientHeight + 10;
          if (m.x < -10) m.x = canvas.clientWidth + 10;
          if (m.x > canvas.clientWidth + 10) m.x = -10;

          ctx.beginPath();
          ctx.fillStyle = m.hue;
          ctx.globalAlpha = m.alpha;
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [active, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      data-hero="particles"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
};

export default Particles;
