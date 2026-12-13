import { motion, useReducedMotion } from "framer-motion";
import type { HistoryEra } from "@/types/curriculum";

interface HistoryTimelineProps {
  eras: HistoryEra[];
}

export function HistoryTimeline({ eras }: HistoryTimelineProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative border-t border-lontar-border">
      {eras.map((era, index) => (
        <motion.article
          key={era.id}
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, delay: index * 0.04 }}
          className="relative grid grid-cols-1 md:grid-cols-12 border-b border-lontar-border"
        >
          {/* Left Column: Monospace Era Period */}
          <div className="md:col-span-4 py-6 pr-6 md:border-r border-lontar-border flex items-start justify-between md:block relative">
            {/* Square timeline marker */}
            <span
              aria-hidden="true"
              className="hidden md:block absolute -right-[4px] top-7 w-[7px] h-[7px] bg-ink"
            />
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted block">
                0{index + 1}
              </span>
              <p className="font-mono text-lg sm:text-xl font-semibold text-terracotta-dark tracking-tight">
                {era.period}
              </p>
            </div>
          </div>

          {/* Right Column: Narrative, Artifact & Significance */}
          <div className="md:col-span-8 py-6 md:pl-8 space-y-3">
            <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-[-0.02em] leading-snug">
              {era.title}
            </h3>

            <p className="text-sm sm:text-base text-ink leading-relaxed">
              {era.summary}
            </p>

            <div className="pt-3 border-t border-lontar-border space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink">
                {era.keyArtifact}
              </p>
              <p className="text-sm text-ink-muted leading-relaxed">
                {era.significance}
              </p>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
