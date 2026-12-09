import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { Award, ExternalLink } from 'lucide-react';
import { certifications } from '../data/certifications';

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-muted/30 dark:bg-slate-950/50">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Certifications"
          subtitle="Verified courses and technical workshops."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <GlassCard className="p-6 h-full flex flex-col group">
                <div className="p-2.5 bg-purple-500/10 rounded-xl w-fit mb-4">
                  <Award className="text-purple-500" size={22} />
                </div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
                  {cert.title}
                </h3>
                {cert.org && (
                  <p className="text-sm text-muted-foreground mb-4">{cert.org}</p>
                )}

                {(cert.date || cert.url) && (
                  <div className="flex items-center justify-between mt-auto pt-3">
                    {cert.date ? (
                      <span className="text-xs font-mono text-white/40">{cert.date}</span>
                    ) : (
                      <span />
                    )}
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${cert.title} credential`}
                        className="p-2 rounded-full bg-white/5 hover:bg-purple-500/20 transition-colors"
                      >
                        <ExternalLink size={14} className="text-white/70" />
                      </a>
                    )}
                  </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
