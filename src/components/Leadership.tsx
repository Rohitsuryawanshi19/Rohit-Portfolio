import React from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, Calendar } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { leadershipRoles, hackathons } from '../data/leadership';

const Leadership: React.FC = () => {
  return (
    <section id="leadership" className="py-24 bg-transparent overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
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
            <GlassCard className="p-7 sm:p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-purple-500/10 rounded-xl border border-purple-500/20">
                  <Users className="text-purple-600 dark:text-purple-400" size={20} />
                </div>
                <h3 className="text-xl font-bold text-card-foreground">Campus Leadership</h3>
              </div>

              <div className="space-y-5">
                {leadershipRoles.map((item) => (
                  <div
                    key={`${item.role}-${item.organization}`}
                    className="pb-5 border-b border-border last:pb-0 last:border-b-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-card-foreground">{item.role}</h4>
                      {item.period && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                          <Calendar size={12} /> {item.period}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-purple-700 dark:text-purple-300 mt-1">
                      {item.organization}
                    </p>
                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {item.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400 shrink-0" />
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
            transition={{ delay: 0.08 }}
          >
            <GlassCard className="p-7 sm:p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-blue-500/10 rounded-xl border border-blue-500/20">
                  <Trophy className="text-blue-700 dark:text-blue-400" size={20} />
                </div>
                <h3 className="text-xl font-bold text-card-foreground">Hackathons</h3>
              </div>

              <div className="space-y-5">
                {hackathons.map((hack) => (
                  <div key={hack.event}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-card-foreground">{hack.event}</h4>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/25">
                        {hack.team}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-purple-700 dark:text-purple-300 mt-1.5">
                      {hack.project}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      <span className="text-card-foreground font-medium">Role:</span> {hack.role}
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
