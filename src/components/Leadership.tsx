import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Users, Trophy, Calendar, Award, RotateCw } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { leadershipRoles, hackathons } from '../data/leadership';

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  ariaLabel: string;
}

const FlipCard: React.FC<FlipCardProps> = ({ front, back, ariaLabel }) => {
  const [flipped, setFlipped] = useState(false);
  const reduceMotion = useReducedMotion();

  const toggle = () => setFlipped((prev) => !prev);

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${ariaLabel} (${flipped ? 'showing details, click to flip back' : 'click to view details'})`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={
          reduceMotion
            ? { duration: 0.01 }
            : { type: 'spring', stiffness: 220, damping: 24 }
        }
        style={{ transformStyle: 'preserve-3d' }}
        className="relative grid h-full w-full cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-2xl"
      >
        {/* Front Face */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className="col-start-1 row-start-1 h-full"
        >
          <GlassCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
            {front}
            <div className="pt-4 mt-5 border-t border-border/70 flex items-center justify-end gap-1.5 text-xs font-mono text-purple-600 dark:text-purple-300">
              <RotateCw size={12} />
              <span>Click to view details</span>
            </div>
          </GlassCard>
        </div>

        {/* Back Face */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="col-start-1 row-start-1 h-full"
        >
          <GlassCard className="p-6 sm:p-7 h-full flex flex-col justify-between" hover={false}>
            {back}
            <div className="pt-3 mt-4 border-t border-border/70 flex items-center justify-end gap-1.5 text-xs font-mono text-muted-foreground">
              <RotateCw size={12} />
              <span>Click to flip back</span>
            </div>
          </GlassCard>
        </div>
      </motion.div>
    </div>
  );
};

const Leadership: React.FC = () => {
  const lead = leadershipRoles[0];

  return (
    <section id="leadership" className="py-24 bg-transparent overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Leadership & Hackathons"
          subtitle="Campus leadership roles and collaborative hackathon builds — click any card to flip for full details."
        />

        {/* Campus Leadership (Event Lead only, flip card) */}
        {lead && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto mb-8"
          >
            <FlipCard
              ariaLabel={`${lead.role} at ${lead.organization}`}
              front={
                <div className="flex flex-col items-start justify-center py-4 sm:py-6">
                  <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-xs font-mono text-purple-700 dark:text-purple-300 mb-4">
                    <Users size={14} />
                    <span>Campus Leadership</span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-card-foreground mb-2">
                    {lead.role}
                  </h3>
                  <p className="text-base sm:text-lg font-medium text-purple-700 dark:text-purple-300">
                    {lead.organization}
                  </p>
                  {lead.period && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground mt-3">
                      <Calendar size={12} /> {lead.period}
                    </span>
                  )}
                </div>
              }
              back={
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-purple-500/10 rounded-lg border border-purple-500/20">
                        <Users className="text-purple-600 dark:text-purple-400" size={18} />
                      </div>
                      <h3 className="font-editorial text-xl font-semibold text-card-foreground">
                        {lead.role}
                      </h3>
                    </div>
                    {lead.period && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                        <Calendar size={12} /> {lead.period}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-purple-700 dark:text-purple-300 mb-4">
                    {lead.organization}
                  </p>
                  {lead.highlights && lead.highlights.length > 0 && (
                    <ul className="space-y-2">
                      {lead.highlights.map((point, idx) => (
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
              }
            />
          </motion.div>
        )}

        {/* Hackathons & Exhibitions (4 flip cards in exact order) */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {hackathons.map((hack, idx) => (
            <motion.div
              key={hack.event}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="h-full"
            >
              <FlipCard
                ariaLabel={`${hack.event} — ${hack.project}`}
                front={
                  <div className="flex flex-col items-start justify-center py-4 sm:py-8">
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20 shrink-0">
                        <Trophy className="text-blue-700 dark:text-blue-400" size={18} />
                      </div>
                      {hack.badge && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                          <Award size={12} /> {hack.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-card-foreground mb-2.5">
                      {hack.event}
                    </h3>

                    <p className="text-sm sm:text-base font-medium text-purple-700 dark:text-purple-300 leading-snug">
                      {hack.project}
                    </p>
                  </div>
                }
                back={
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="font-editorial text-lg sm:text-xl font-semibold tracking-tight text-card-foreground">
                        {hack.event}
                      </h3>
                      {hack.badge && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                          <Award size={11} /> {hack.badge}
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-mono text-muted-foreground mb-2">
                      {hack.subtitle}
                    </p>

                    <p className="text-sm font-semibold text-purple-700 dark:text-purple-300 mb-1">
                      {hack.project}
                    </p>

                    <p className="text-xs font-mono text-muted-foreground mb-3">
                      <span className="text-card-foreground font-semibold">Role:</span> {hack.role}
                    </p>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3">
                      {hack.description}
                    </p>

                    <ul className="space-y-1.5 mb-4">
                      {hack.highlights.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {hack.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted/70 border border-border text-card-foreground/85"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                }
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
