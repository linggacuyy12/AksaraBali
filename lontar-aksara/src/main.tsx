import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { BrowserRouter } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import { LearningProvider } from "@/context/LearningContext";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <LanguageProvider>
          <LearningProvider>
            <App />
          </LearningProvider>
        </LanguageProvider>
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
);
