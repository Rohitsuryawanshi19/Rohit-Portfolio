import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { experiences } from '../data/experience';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-muted/20 dark:bg-white/[0.02] overflow-x-clip">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Experience"
          subtitle="Applied machine learning and computer vision internship experience."
        />

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 pb-10 border-l-2 border-border last:pb-0"
            >
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-600 dark:bg-purple-500 ring-4 ring-background shadow-sm" />

              <GlassCard className="p-7 sm:p-8" hover={false}>
                <div className="flex flex-wrap justify-between items-start gap-4 mb-5">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-card-foreground flex items-center gap-2.5">
                      <Briefcase className="text-purple-600 dark:text-purple-400 shrink-0" size={20} />
                      <span>{exp.role}</span>
                    </h3>
                    <p className="text-purple-700 dark:text-purple-300 font-semibold mt-1">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-card-foreground bg-muted/80 px-3 py-1 rounded-full border border-border">
                      <MapPin size={14} className="text-purple-600 dark:text-purple-400" />
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border">
                      <Calendar size={14} />
                      {exp.period}
                    </span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <ul className="grid md:grid-cols-2 gap-4">
                  {exp.achievements.map((item, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3 text-sm text-card-foreground/90 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
