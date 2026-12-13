import type { PublicSignExample } from "@/types/curriculum";

interface PublicImplementationCardProps {
  example: PublicSignExample;
}

export function PublicImplementationCard({
  example,
}: PublicImplementationCardProps) {
  return (
    <article className="border border-lontar-border bg-parchment flex flex-col justify-between">
      {/* Clean Editorial Signboard Mock */}
      <div className="bg-ink-deep p-4">
        <div className="border border-gold-dark p-4 text-center space-y-2">
          <p
            className="font-balinese text-2xl sm:text-3xl text-parchment leading-relaxed"
            lang="ban"
          >
            {example.balineseText}
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-light">
            {example.latinText}
          </p>
        </div>
      </div>

      {/* Specimen Metadata */}
      <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-terracotta-dark block">
            {example.location}
          </span>
          <h4 className="font-display font-semibold text-lg text-ink tracking-[-0.015em] leading-snug">
            {example.title}
          </h4>
          <p className="text-xs font-medium text-ink">{example.context}</p>
        </div>

        <p className="text-xs text-ink-muted leading-relaxed pt-2.5 border-t border-lontar-border">
          {example.note}
        </p>
      </div>
    </article>
  );
}
