# Masira's World — Scene 1 (Hero)

A cinematic, fantasy-film-style opening scene: black chamber → dusty
earthen fog → two golden currents colliding at center → a living portal
forms → the title resolves inside it → a silhouetted character is
revealed. Built with React + TypeScript + Tailwind, GSAP for the
timeline-driven sequence, and Framer Motion for the title's simple fade.

## Running it fully offline

Every dependency — **GSAP included** — is a normal npm package, not a
CDN `<script>` tag:

```
npm install
npm run dev
```

`index.html` has no `<script src="https://cdnjs...">` and no
`<link href="https://fonts.googleapis.com...">`. The two typefaces
(Cinzel, Cormorant Garamond) are also npm packages (`@fontsource/*`),
imported directly in `src/index.tsx`. Once `npm install` has pulled
everything down once, `npm run build` / `npm run dev` make zero
third-party network requests — the whole scene, animation engine, and
fonts are bundled locally.

## Structure

```
src/
  HeroScene/
    types.ts            Shared timeline constants & phase types
    useHeroTimeline.ts  Master GSAP timeline (fog-in, energy-in, phase state)
    useReducedMotion.ts Small hook for prefers-reduced-motion
    Background.tsx      #050505 base + vignette
    Fog.tsx              Earthy dust plumes, perpetual slow drift
    Lighting.tsx         Ambient CSS volumetric light shafts
    EnergyLines.tsx      Two golden currents, drawn in, sparks
    Collision.tsx        Flash / spark burst / tiny screen shake
    Portal.tsx            Expanding ring, living particle edge, infinite rotation
    WelcomeText.tsx       "WELCOME TO / <NAME>" inside the portal (Framer Motion)
    Character.tsx         Silhouette, right third, fade + idle only
    Particles.tsx         Canvas-based ambient dust, runs forever
    HeroScene.tsx          Orchestrator — wires every phase together
    index.ts               Barrel export
  App.tsx                 Mounts <HeroScene /> — Scene 1 only, no other sections
  index.tsx, index.css     Entry + fonts + Tailwind
```

## How the timeline is orchestrated

`useHeroTimeline` owns one master `gsap.timeline()` for the two
simplest cross-fades (fog and energy-lines opacity) and exposes a
`phase` string (`"black" → "smoke" → "energy" → "collision" → "portal"
→ "text" → "character" → "ambient"`). `HeroScene` derives an `active`
boolean per child from `phase`, and each of `Collision`, `Portal`, and
`Character` runs its **own** internal GSAP timeline the moment it
becomes active. This keeps components self-contained (each owns the
DOM nodes it animates) while still guaranteeing the beats land at the
times in the brief:

| Time | Beat |
|---|---|
| 0–2s | Black |
| 2–4s | Dust fog fades in |
| 4s | Energy lines draw in from both sides |
| 5s | Collision — flash, sparks, tiny shake |
| 5–7s | Portal expands, edge comes alive |
| 7–9s | Title fades up inside the portal |
| 9–10s | Character silhouette fades in |
| 10s+ | Portal rotates, fog drifts, dust floats — forever |

`prefers-reduced-motion` is respected throughout: when it's on, every
component skips straight to its resting state instead of animating.

## Swapping in the real character art

`Character.tsx` renders a placeholder cloaked-figure `<path>`. Replace
the shape (or swap the whole `<svg>` for an `<img>`/PNG cutout) — the
fade-in + idle-sway animation logic around it doesn't need to change.

## Tuning the look

All of the brief's exact colors live in `tailwind.config.js`
(`dust-1..4`, `gold-1..3`, `warm-white`) and are also used directly as
hex values inside the SVGs (SVG `fill`/`stroke` don't resolve Tailwind
classes, so those two are kept in sync manually — update both if you
change the palette).
