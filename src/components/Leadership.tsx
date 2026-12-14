import React from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, Calendar, Award } from 'lucide-react';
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

        {/* Campus Leadership */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-8"
        >
          <GlassCard className="p-7 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-purple-500/10 rounded-xl border border-purple-500/20">
                <Users className="text-purple-600 dark:text-purple-400" size={20} />
              </div>
              <h3 className="font-editorial text-xl font-semibold tracking-tight text-card-foreground">
                Campus Leadership
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {leadershipRoles.map((item) => (
                <div
                  key={`${item.role}-${item.organization}`}
                  className="p-5 rounded-xl border border-border/80 bg-background/40 dark:bg-white/[0.02]"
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

        {/* Hackathons & Exhibitions */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {hackathons.map((hack, idx) => (
            <motion.div
              key={hack.event}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
            >
              <GlassCard className="p-6 sm:p-7 h-full flex flex-col">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20 shrink-0">
                      <Trophy className="text-blue-700 dark:text-blue-400" size={18} />
                    </div>
                    <h3 className="font-editorial text-lg sm:text-xl font-semibold tracking-tight text-card-foreground">
                      {hack.event}
                    </h3>
                  </div>

                  {hack.badge && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                      <Award size={12} /> {hack.badge}
                    </span>
                  )}
                </div>

                <p className="text-xs font-mono text-muted-foreground mb-3">
                  {hack.subtitle}
                </p>

                <p className="text-sm sm:text-base font-semibold text-purple-700 dark:text-purple-300 mb-1.5">
                  {hack.project}
                </p>

                <p className="text-xs font-mono text-muted-foreground mb-3">
                  <span className="text-card-foreground font-semibold">Role:</span> {hack.role}
                </p>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {hack.description}
                </p>

                <ul className="space-y-2 mb-5">
                  {hack.highlights.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-border flex flex-wrap gap-1.5">
                  {hack.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-muted/70 border border-border text-card-foreground/85"
                    >
                      {tag}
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

export default Leadership;
