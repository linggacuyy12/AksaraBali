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
  const { isExamActive, setExamActive } = useLearning();

  useEffect(() => {
    const state = location.state as LocationState | null;
    if (!state?.scrollTo && !location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.state, location.hash]);

  useEffect(() => {
    if (isExamActive && location.pathname !== "/ujian") {
      setExamActive(false);
    }
  }, [isExamActive, location.pathname, setExamActive]);

  return (
    <div className="min-h-screen flex flex-col bg-sanggar text-cream">
      <Navbar />
      <div className="flex-1 flex flex-col">
        <Outlet />
      </div>
      <Footer />
      <FloatingWianjana />
    </div>
  );
}
