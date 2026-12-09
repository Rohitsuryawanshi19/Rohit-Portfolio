import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../data/experience';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-muted/30 dark:bg-slate-950/50">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Professional Journey"
          subtitle="Hands-on engineering experience in applied AI and machine learning."
        />

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 pb-12 border-l border-white/10 last:pb-0"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]" />

              <div className="bg-slate-900 dark:bg-white/5 border border-slate-800 dark:border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                      <Briefcase className="text-purple-500" size={20} /> {exp.role}
                    </h3>
                    <p className="text-purple-400 font-medium mt-1">{exp.company}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1.5 text-slate-300 dark:text-muted-foreground text-sm bg-slate-800 dark:bg-white/5 px-3 py-1 rounded-full border border-slate-700 dark:border-white/5">
                      <MapPin size={14} /> {exp.location}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-300 dark:text-muted-foreground text-sm bg-slate-800 dark:bg-white/5 px-3 py-1 rounded-full border border-slate-700 dark:border-white/5">
                      <Calendar size={14} /> {exp.period}
                    </div>
                  </div>
                </div>

                <p className="text-slate-300 dark:text-muted-foreground mb-6">{exp.description}</p>

                <ul className="grid md:grid-cols-2 gap-4">
                  {exp.achievements.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-white/80">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
