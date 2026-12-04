import { App } from "@lore/app";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./style.css";

const root = document.querySelector<HTMLElement>("#root");

if (!root) {
  throw new Error("Lore's root element was not found in index.html");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
