import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { Award, ExternalLink } from 'lucide-react';
import { certifications } from '../data/certifications';

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 bg-transparent overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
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
              transition={{ delay: i * 0.06 }}
            >
              <GlassCard className="p-6 h-full flex flex-col group">
                <div className="p-2.5 bg-purple-500/10 border border-purple-500/20 rounded-xl w-fit mb-4">
                  <Award className="text-purple-600 dark:text-purple-400" size={20} />
                </div>
                <h3 className="text-lg font-bold text-card-foreground mb-1 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                  {cert.title}
                </h3>
                {cert.org && (
                  <p className="text-sm text-muted-foreground mb-4">{cert.org}</p>
                )}

                {(cert.date || cert.url) && (
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
                    {cert.date ? (
                      <span className="text-xs font-mono text-muted-foreground">{cert.date}</span>
                    ) : (
                      <span />
                    )}
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${cert.title} credential`}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted hover:bg-purple-500/15 text-xs font-medium text-card-foreground hover:text-purple-700 dark:hover:text-purple-300 border border-border transition-colors"
                      >
                        <span>Credential</span>
                        <ExternalLink size={12} />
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
