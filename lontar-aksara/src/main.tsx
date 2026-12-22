import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { BrowserRouter } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import { LearningProvider } from "@/context/LearningContext";
import { ThemeProvider } from "@/context/ThemeContext";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ThemeProvider>
          <LanguageProvider>
            <LearningProvider>
              <App />
            </LearningProvider>
          </LanguageProvider>
        </ThemeProvider>
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
);
