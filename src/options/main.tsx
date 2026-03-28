import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { OptionsApp } from "@/options/OptionsApp";
import "@/styles/index.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <OptionsApp />
  </StrictMode>
);
