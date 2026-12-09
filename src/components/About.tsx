import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { Eye, Server, Activity, ShieldCheck } from 'lucide-react';
import { profile, type AboutProofCard } from '../data/profile';

const proofIconMap: Record<AboutProofCard['id'], React.ElementType> = {
  cv: Eye,
  backend: Server,
  realtime: Activity,
  testing: ShieldCheck,
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading
              title="About Me"
              subtitle={profile.headline}
            />
            <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profile.aboutProofCards.map((item, i) => {
              const Icon = proofIconMap[item.id];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <GlassCard className="p-8 h-full">
                    <div className="p-3 bg-purple-500/10 rounded-xl w-fit mb-4">
                      <Icon className="text-purple-500" size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm font-mono leading-relaxed">{item.proof}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
