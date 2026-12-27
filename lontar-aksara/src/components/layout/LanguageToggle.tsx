import { SegmentedTabs, type SegmentedTabItem } from "@/components/ui/SegmentedTabs";
import { prefetchEnglishContent, useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import type { Language } from "@/types/curriculum";

interface LanguageToggleProps {
  className?: string;
}

const LANGUAGE_ITEMS: readonly SegmentedTabItem<Language>[] = [
  { value: "id", label: "ID", ariaLabel: "Bahasa Indonesia" },
  { value: "en", label: "EN", ariaLabel: "English" },
];

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { language, setLanguage, content } = useLanguage();

  return (
    <SegmentedTabs
      items={LANGUAGE_ITEMS}
      value={language}
      onChange={setLanguage}
      onItemHover={(val) => {
        if (val === "en") prefetchEnglishContent();
      }}
      role="radiogroup"
      maxOvershoot={2}
      ariaLabel={content.ui.nav.languageLabel}
      className={cn(
        "inline-flex shrink-0 rounded-[8px] border border-line bg-obsidian-surface p-0.5 gap-0.5",
        className,
      )}
      thumbClassName="rounded-[6px] bg-chalk"
      itemClassName="h-8 min-[360px]:h-9 sm:h-8 min-w-8 min-[360px]:min-w-9 sm:min-w-0 rounded-[6px] px-2.5 text-[12px] font-medium tracking-[0.01em]"
      activeItemClassName="text-obsidian font-semibold"
      inactiveItemClassName="text-graphite hover:text-chalk"
    />
  );
}
