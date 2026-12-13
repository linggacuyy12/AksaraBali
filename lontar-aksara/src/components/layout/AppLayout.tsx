import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingWianjana } from "@/components/ui/FloatingWianjana";
import { useLearning } from "@/context/LearningContext";

interface LocationState {
  scrollTo?: string;
}

export function AppLayout() {
  const location = useLocation();
  const { isExamMode, setExamMode } = useLearning();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const state = location.state as LocationState | null;
    if (!state?.scrollTo) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.state]);

  useEffect(() => {
    if (isExamMode && location.pathname !== "/final-quiz") {
      setExamMode(false);
    }
  }, [isExamMode, location.pathname, setExamMode]);

  return (
    <div className="min-h-screen flex flex-col bg-parchment text-ink">
      {isHome && <Navbar />}
      <div className="flex-1 flex flex-col">
        <Outlet />
      </div>
      <Footer />
      <FloatingWianjana />
    </div>
  );
}
