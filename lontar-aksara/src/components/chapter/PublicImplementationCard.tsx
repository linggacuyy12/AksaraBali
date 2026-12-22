import type { PublicSignExample } from "@/types/curriculum";

interface PublicImplementationCardProps {
  example: PublicSignExample;
}

export function PublicImplementationCard({
  example,
}: PublicImplementationCardProps) {
  return (
    <article className="border border-line bg-obsidian-surface rounded-[10px] overflow-hidden flex flex-col justify-between">
      {/* Recessed Obsidian Signboard Mock */}
      <div className="bg-obsidian border-b border-line p-4">
        <div className="border border-champagne/40 rounded-[4px] p-4 text-center space-y-2">
          <p
            className="font-balinese text-2xl sm:text-3xl text-chalk leading-relaxed break-words"
            lang="ban"
          >
            {example.balineseText}
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] text-champagne break-words">
            {example.latinText}
          </p>
        </div>
      </div>

      {/* Archival Metadata Footer */}
      <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-champagne block">
            {example.location}
          </span>
          <h4 className="font-display font-semibold text-lg text-chalk tracking-[-0.015em] leading-snug">
            {example.title}
          </h4>
          <p className="text-xs font-medium text-chalk/88">{example.context}</p>
        </div>

        <p className="text-xs text-graphite leading-relaxed pt-2.5 border-t border-line">
          {example.note}
        </p>
      </div>
    </article>
  );
}
