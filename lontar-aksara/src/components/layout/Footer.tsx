import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="border-t border-lontar-border bg-parchment-warm/40 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="font-display font-semibold text-lg tracking-[-0.025em] text-ink">
              {content.ui.brand.name}
            </span>
            <span className="font-balinese text-base text-ink-muted" lang="ban">
              ᬦᬯᬓ᭄ᬱᬭ
            </span>
          </div>
          <p className="text-xs text-ink-muted leading-relaxed">
            {content.ui.footer.credit}
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-ink">
            {content.ui.brand.tagline}
          </p>
          <p className="text-xs text-ink-muted leading-relaxed">
            {content.ui.footer.storageNote}
          </p>
        </div>

        <div className="space-y-1.5 md:text-right">
          <p className="text-xs font-semibold text-terracotta-dark">
            {content.ui.brand.competitionContext}
          </p>
          <p className="font-mono text-xs text-ink-muted">
            Unicode Balinese · U+1B00–U+1B7F
          </p>
        </div>
      </div>
    </footer>
  );
}
