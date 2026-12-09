import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { Users, Trophy, Calendar } from 'lucide-react';
import { leadershipRoles, hackathons } from '../data/leadership';

const Leadership = () => {
  return (
    <section id="leadership" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Leadership & Hackathons"
          subtitle="Campus leadership roles and collaborative hackathon builds."
        />

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-purple-500/10 rounded-xl">
                  <Users className="text-purple-500" size={22} />
                </div>
                <h3 className="text-xl font-bold text-white">Campus Leadership</h3>
              </div>

              <div className="space-y-5">
                {leadershipRoles.map((item) => (
                  <div
                    key={`${item.role}-${item.organization}`}
                    className="pb-5 border-b border-white/10 last:pb-0 last:border-b-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-white">{item.role}</h4>
                      {item.period && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                          <Calendar size={12} /> {item.period}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-purple-400 mt-1">{item.organization}</p>
                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {item.highlights.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-blue-500/10 rounded-xl">
                  <Trophy className="text-blue-400" size={22} />
                </div>
                <h3 className="text-xl font-bold text-white">Hackathons</h3>
              </div>

              <div className="space-y-5">
                {hackathons.map((hack) => (
                  <div key={hack.event}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-white">{hack.event}</h4>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                        {hack.team}
                      </span>
                    </div>
                    <p className="text-sm text-purple-300 mt-1">{hack.project}</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <span className="text-white/80 font-medium">Role:</span> {hack.role}
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
