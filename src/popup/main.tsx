import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { PopupApp } from "@/popup/PopupApp";
import "@/styles/index.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <PopupApp />
  </StrictMode>
);
