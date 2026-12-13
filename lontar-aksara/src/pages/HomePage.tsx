import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HeroSection } from "@/components/hero/HeroSection";
import { LevelSelector } from "@/components/lontar/LevelSelector";
import { LontarMap } from "@/components/lontar/LontarMap";
import { PatraDivider } from "@/components/ui/PatraDivider";

interface HomeLocationState {
  scrollTo?: string;
}

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as HomeLocationState | null;
    if (state?.scrollTo) {
      document.getElementById(state.scrollTo)?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.state]);

  const scrollToLontar = () => {
    document.getElementById("peta-lontar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="flex-1 overflow-x-clip">
      <HeroSection onExplore={scrollToLontar} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PatraDivider />
      </div>

      <LevelSelector />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PatraDivider />
      </div>

      <LontarMap />
    </main>
  );
}
