import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, School, Calendar } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { educationData } from '../data/education';

const Education: React.FC = () => {
  const item = educationData[0];
  if (!item) return null;

  return (
    <section id="education" className="py-24 bg-muted/40 dark:bg-muted/20 overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Education"
          subtitle="Academic foundation in Computer Science Engineering."
          align="center"
        />

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <GlassCard className="p-6 sm:p-8" hover={false}>
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 shrink-0">
                    <GraduationCap className="text-purple-600 dark:text-purple-400" size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-card-foreground">
                      {item.degree}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300 font-medium mt-0.5">
                      <School size={14} className="shrink-0" />
                      <span>{item.institution}</span>
                    </div>
                  </div>
                </div>

                {item.status && (
                  <span className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/25 rounded-full">
                    {item.status}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold bg-purple-500/10 border border-purple-500/25 rounded-md text-purple-700 dark:text-purple-300">
                  {item.grade}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-muted-foreground">
                  <Calendar size={14} className="text-blue-700 dark:text-blue-400" />
                  {item.duration}
                </span>
              </div>

              <ul className="space-y-2 border-t border-border pt-4">
                {item.description.map((desc, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400 shrink-0" />
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
