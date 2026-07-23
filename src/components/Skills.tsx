import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "C++", "Java", "MATLAB"]
  },
  {
    title: "AI & Machine Learning",
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "MediaPipe", "NLTK"]
  },
  {
    title: "Web Development",
    skills: ["React", "Node.js", "Express", "Flask", "Tailwind CSS"]
  },
  {
    title: "Tools & Others",
    skills: ["Git", "Pandas", "Pickle", "EJS", "NumPy"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-muted/30 dark:bg-slate-950/50">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Technical Arsenal" 
          subtitle="A comprehensive suite of technologies I use to bring intelligent ideas to life."
          align="center"
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <GlassCard className="p-8 h-full border-t-2 border-t-purple-500/20">
                <h3 className="text-xl font-bold text-white mb-6 pb-4 border-b border-white/5">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1.5 text-xs font-medium bg-white/5 text-purple-300 rounded-md border border-white/10 hover:border-purple-500/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;