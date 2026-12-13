import React from 'react';
import { motion } from 'framer-motion';
import { Radio } from 'lucide-react';
import { nowData } from '../data/now';

const NowStrip: React.FC = () => {
  return (
    <section
      aria-label="Currently building"
      className="py-10 bg-muted/35 dark:bg-muted/15 border-y border-border/70 overflow-x-clip"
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

        <div className="grid md:grid-cols-3 gap-4">
          {nowData.items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-xl border border-border bg-card/90 p-4 flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-card-foreground leading-snug">
                  {item.title}
                </h3>
                <span className="shrink-0 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/25">
                  {item.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NowStrip;
