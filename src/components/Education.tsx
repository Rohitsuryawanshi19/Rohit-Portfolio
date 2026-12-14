import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, School, Calendar } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import PixelCard from './PixelCard';
import { educationData } from '../data/education';
import { useTheme } from '../context/useTheme';

const Education: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="education" className="py-24 bg-muted/20 dark:bg-white/[0.02] overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Education"
          subtitle="Academic foundation in Computer Science Engineering."
          align="center"
        />

        <div className="max-w-5xl mx-auto space-y-8">
          {educationData.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`w-full md:w-[68%] lg:w-[62%] ${isLeft ? 'md:mr-auto' : 'md:ml-auto'}`}
              >
                <PixelCard
                  colors={isDark ? ['#f8fafc', '#f1f5f9', '#cbd5e1'] : ['#7e22ce', '#6366f1', '#94a3b8']}
                  glowColor={isDark ? '#cbd5e1' : '#7e22ce'}
                  shape="square"
                  origin="center"
                  gap={5}
                  pixelSize={2}
                  speed={35}
                  revealDuration={600}
                  spotlight={0.5}
                  glow={0.5}
                  opacity={0.35}
                  fade={0.7}
                  trigger="hover"
                  radius={24}
                  clickPulse
                  intro
                  theme={isDark ? 'dark' : 'light'}
                  className="!w-full !h-auto !block p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 shrink-0">
                        <GraduationCap className="text-purple-600 dark:text-purple-400" size={22} />
                      </div>
                      <div>
                        <h3 className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-card-foreground">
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
                </PixelCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
