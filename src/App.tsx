import React from "react";
import { HeroScene } from "./HeroScene";

/**
 * Demo mount point. Scene 1 only, per the brief — no placeholder
 * portfolio sections below it.
 */
const App: React.FC = () => {
  return <HeroScene name="MASIRA'S WORLD" eyebrow="WELCOME TO" />;
};

export default App;
