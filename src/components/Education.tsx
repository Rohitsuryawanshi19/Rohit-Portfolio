import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, School, Calendar, Sparkles } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { educationData } from '../data/education';

const Education = () => {
  return (
    <section id="education" className="relative py-24 bg-background overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-[10%] opacity-10"
        >
          <GraduationCap size={120} className="text-purple-500" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 right-[10%] opacity-10"
        >
          <Sparkles size={100} className="text-blue-500" />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex items-center justify-center gap-4 mb-2">
          <GraduationCap className="text-purple-500" size={32} />
          <SectionHeading
            title="Education"
            subtitle="Academic foundation in Computer Science Engineering."
            align="center"
          />
        </div>

        <div className="max-w-3xl mx-auto mt-12 space-y-8">
          {educationData.map((item) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard className="p-8 group hover:border-purple-500/50 transition-all duration-500">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500">
                    <GraduationCap className="text-white" size={24} />
                  </div>
                  {item.status && (
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-full">
                      {item.status}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all">
                  {item.degree}
                </h3>

                <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <School size={14} className="text-purple-500" />
                    {item.institution}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={14} className="text-blue-500" />
                    {item.duration}
                  </div>
                </div>

                <div className="inline-block px-3 py-1 mb-4 text-xs font-mono font-bold bg-white/5 border border-white/10 rounded text-purple-300">
                  {item.grade}
                </div>

                <ul className="space-y-2">
                  {item.description.map((desc, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                      {desc}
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

export default Education;
