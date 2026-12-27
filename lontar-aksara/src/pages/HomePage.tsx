import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { HeroSection } from "@/components/hero/HeroSection";
import { NavaksaraSplash } from "@/components/hero/NavaksaraSplash";
import { shouldShowSplash } from "@/components/hero/workbenchData";
import { BalineseNameStudio } from "@/components/home/BalineseNameStudio";
import { HistoryHorizontalSection } from "@/components/home/HistoryHorizontalSection";
import { LevelSelector } from "@/components/lontar/LevelSelector";
import { LontarMap } from "@/components/lontar/LontarMap";
import { scrollToSectionById } from "@/lib/utils";

interface HomeLocationState {
  scrollTo?: string;
}

export function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [heroOpened, setHeroOpened] = useState<boolean>(() => !shouldShowSplash());

  const handleOpenHero = useCallback(() => {
    setHeroOpened(true);
  }, []);

  useEffect(() => {
    const state = location.state as HomeLocationState | null;
    const targetId = state?.scrollTo ?? (location.hash ? location.hash.slice(1) : null);
    if (targetId) {
      requestAnimationFrame(() => {
        scrollToSectionById(targetId);
      });
      if (state?.scrollTo) {
        navigate(`${location.pathname}${location.hash}`, {
          replace: true,
          state: null,
        });
      }
    }
  }, [location.key, location.state, location.hash, location.pathname, navigate]);

  const scrollToLontar = () => {
    scrollToSectionById("peta-lontar");
  };

  const scrollToHistory = () => {
    scrollToSectionById("sejarah");
  };

  return (
    <main id="main-content" className="flex-1 overflow-x-clip bg-obsidian text-chalk">
      <NavaksaraSplash onOpenHero={handleOpenHero} />
      <HeroSection
        onExplore={scrollToLontar}
        onReadHistory={scrollToHistory}
        opened={heroOpened}
      />
      <HistoryHorizontalSection />
      <BalineseNameStudio />
      <LevelSelector />
      <LontarMap />
    </main>
  );
}
