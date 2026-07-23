import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { Award, ExternalLink } from 'lucide-react';

const certs = [
  {
    title: "Computational Data Science",
    org: "Indiana University",
    date: "2024",
    icon: "🎓"
  },
  {
    title: "Master Data Management",
    org: "TCS iQN",
    date: "2024",
    icon: "🏢"
  },
  {
    title: "MATLAB Onramp",
    org: "MathWorks",
    date: "2023",
    icon: "📊"
  },
  {
    title: "Machine Learning",
    org: "NPTEL",
    date: "2023",
    icon: "🤖"
  }
];

const Certifications = () => {
  return (
    <section className="py-24 bg-muted/30 dark:bg-slate-950/50">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Certifications" 
          subtitle="Continuous learning and professional validation."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="p-6 group">
                <div className="text-4xl mb-4">{cert.icon}</div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{cert.org}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs font-mono text-white/40">{cert.date}</span>
                  <button className="p-2 rounded-full bg-white/5 hover:bg-purple-500/20 transition-colors">
                    <ExternalLink size={14} className="text-white/60" />
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;