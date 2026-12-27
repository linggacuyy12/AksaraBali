import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingWianjana } from "@/components/ui/FloatingWianjana";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { scrollWindowInstant } from "@/lib/utils";

interface LocationState {
  scrollTo?: string;
}

export function AppLayout() {
  const location = useLocation();
  const prevPathnameRef = useRef(location.pathname);
  const { content } = useLanguage();
  const { isExamActive, setExamActive } = useLearning();

  useEffect(() => {
    const brand = content.ui.brand.name;
    const path = location.pathname;
    let title = `${brand} · ${content.ui.brand.tagline}`;

    if (path === "/bab/wianjana") {
      title = `${content.chapters.wianjana.title} · ${brand}`;
    } else if (path === "/bab/pengangge-suara") {
      title = `${content.chapters["pengangge-suara"].title} · ${brand}`;
    } else if (path === "/bab/pengangge-tengenan") {
      title = `${content.chapters["pengangge-tengenan"].title} · ${brand}`;
    } else if (path === "/lab") {
      title = `${content.ui.labUi.pageTitle} · ${brand}`;
    } else if (path === "/ujian") {
      title = `${content.finalQuiz.title} · ${brand}`;
    }

    document.title = title;
  }, [location.pathname, content]);

  useEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== location.pathname;
    prevPathnameRef.current = location.pathname;
    if (!pathnameChanged) return;

    const state = location.state as LocationState | null;
    if (!state?.scrollTo && !location.hash) {
      scrollWindowInstant(0);
    }
  }, [location.pathname, location.state, location.hash]);

  useEffect(() => {
    if (isExamActive && location.pathname !== "/ujian") {
      setExamActive(false);
    }
  }, [isExamActive, location.pathname, setExamActive]);

  return (
    <div className="min-h-dvh flex flex-col bg-sanggar text-cream">
      <Navbar />
      <div className="flex-1 flex flex-col">
        <Outlet />
      </div>
      <Footer />
      <FloatingWianjana />
    </div>
  );
}
