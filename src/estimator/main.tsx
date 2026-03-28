import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { EstimatorApp } from "@/estimator/EstimatorApp";
import "@/styles/index.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <EstimatorApp />
  </StrictMode>
);
