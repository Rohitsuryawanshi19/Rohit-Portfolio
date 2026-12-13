import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import TiltCardGrid, { TiltCard } from './TiltCardGrid';
import { Eye, Server, Activity, ShieldCheck } from 'lucide-react';
import { profile, type AboutProofCard } from '../data/profile';

const proofIconMap: Record<AboutProofCard['id'], React.ElementType> = {
  cv: Eye,
  backend: Server,
  realtime: Activity,
  testing: ShieldCheck,
};

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-transparent border-t border-border/60 overflow-x-clip">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading
              title="About Me"
              subtitle={profile.headline}
            />
            <div className="space-y-5 text-muted-foreground text-base sm:text-lg leading-relaxed">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <TiltCardGrid>
            {profile.aboutProofCards.map((item, i) => {
              const Icon = proofIconMap[item.id];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <TiltCard className="p-7">
                    <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl w-fit mb-4">
                      <Icon className="text-purple-600 dark:text-purple-400" size={24} />
                    </div>
                    <h3 className="font-editorial text-lg font-semibold tracking-tight text-card-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm font-mono leading-relaxed">
                      {item.proof}
                    </p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </TiltCardGrid>
        </div>
      </div>
    </section>
  );
};

export default About;
