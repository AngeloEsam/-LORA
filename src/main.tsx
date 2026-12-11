import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@/styles/globals.css";
import { brand } from "@/config/brand.config";
import { applyTheme } from "@/lib/theme";
import App from "./App";

applyTheme(brand.colors);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
