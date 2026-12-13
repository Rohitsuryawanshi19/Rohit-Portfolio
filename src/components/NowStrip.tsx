import React from 'react';
import { Radio } from 'lucide-react';
import { nowData } from '../data/now';
import LogoLoop, { type LogoItem } from './LogoLoop';

const NowStrip: React.FC = () => {
  const cardItems: LogoItem[] = nowData.items.map((item) => ({
    title: item.title,
    node: (
      <article className="w-[290px] sm:w-[360px] rounded-xl border border-border bg-card/85 backdrop-blur-md p-4 flex flex-col justify-between gap-2 whitespace-normal text-left">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-editorial text-sm sm:text-base font-semibold text-card-foreground leading-snug">
            {item.title}
          </h3>
          <span className="shrink-0 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/25">
            {item.status}
          </span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {item.detail}
        </p>
      </article>
    ),
  }));

  return (
    <section
      aria-label="Currently building"
      className="py-10 bg-muted/20 dark:bg-white/[0.02] border-y border-border/70 overflow-x-clip"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div className="inline-flex items-center gap-2">
            <Radio size={15} className="text-purple-600 dark:text-purple-400" />
            <h2 className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-foreground">
              Currently Building
            </h2>
          </div>
          <span className="text-xs font-mono text-muted-foreground">
            Last updated: {nowData.lastUpdated}
          </span>
        </div>

        <LogoLoop
          logos={cardItems}
          speed={70}
          direction="left"
          logoHeight={116}
          gap={24}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          ariaLabel="Currently building items"
          className="py-2"
        />
      </div>
    </section>
  );
};

export default NowStrip;
