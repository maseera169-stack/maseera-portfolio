import React from "react";
import { createRoot } from "react-dom/client";

// Fonts loaded from npm packages (@fontsource), not a Google Fonts <link>.
// This is what makes the whole scene — GSAP included — work with zero
// network requests once installed.
import "@fontsource/cinzel/400.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/cormorant-garamond/500.css";

import "./index.css";
import App from "./App";

const root = createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
