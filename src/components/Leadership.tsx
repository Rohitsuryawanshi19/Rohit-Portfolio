import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Users, Trophy, Calendar, Award, RotateCw, Plus } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import { leadershipRoles, hackathons } from '../data/leadership';
import { useTheme } from '../context/useTheme';

interface AccordionFlipItem {
  id: string;
  kind: 'leadership' | 'hackathon';
  kicker: string;
  title: string;
  subtitle: string;
  projectOrOrg: string;
  badge?: string;
  role?: string;
  period?: string;
  description?: string;
  highlights: string[];
  tags: string[];
  backdrop: string;
  accent: string;
}

function makeMeshBackdrop(c1: string, c2: string, c3: string, c4: string): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='900' viewBox='0 0 1200 900'>
<defs>
<linearGradient id='b' x1='0' y1='0' x2='0.3' y2='1'>
<stop offset='0' stop-color='${c2}'/><stop offset='1' stop-color='${c1}'/>
</linearGradient>
<radialGradient id='a' cx='0.24' cy='0.18' r='0.75'>
<stop offset='0' stop-color='${c3}' stop-opacity='0.85'/>
<stop offset='1' stop-color='${c3}' stop-opacity='0'/>
</radialGradient>
<radialGradient id='c' cx='0.82' cy='0.86' r='0.7'>
<stop offset='0' stop-color='${c4}' stop-opacity='0.85'/>
<stop offset='1' stop-color='${c4}' stop-opacity='0'/>
</radialGradient>
</defs>
<rect width='1200' height='900' fill='url(#b)'/>
<rect width='1200' height='900' fill='url(#a)'/>
<rect width='1200' height='900' fill='url(#c)'/>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const FRAMER_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

const Leadership: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const reduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number>(-1);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const items: AccordionFlipItem[] = useMemo(() => {
    const palettes = isDark
      ? [
          ['#1a102b', '#4c1d95', '#7e22ce', '#090812'],
          ['#0f172a', '#312e81', '#6366f1', '#090a14'],
          ['#0b1d26', '#1e3a8a', '#38bdf8', '#080e17'],
          ['#1c112b', '#581c87', '#a855f7', '#0b0814'],
          ['#141e2e', '#1d4ed8', '#60a5fa', '#080c14'],
        ]
      : [
          ['#ede9fe', '#c4b5fd', '#a855f7', '#f5f3ff'],
          ['#e0e7ff', '#c7d2fe', '#6366f1', '#eef2ff'],
          ['#e0f2fe', '#bae6fd', '#38bdf8', '#f0f9ff'],
          ['#f3e8ff', '#d8b4fe', '#9333ea', '#faf5ff'],
          ['#dbeafe', '#bfdbfe', '#3b82f6', '#eff6ff'],
        ];

    const accents = ['#a855f7', '#6366f1', '#38bdf8', '#c084fc', '#60a5fa'];

    const lead = leadershipRoles[0];
    const list: AccordionFlipItem[] = [];

    if (lead) {
      const [c1, c2, c3, c4] = palettes[0];
      list.push({
        id: `lead-${lead.role}`,
        kind: 'leadership',
        kicker: 'Campus Leadership',
        title: lead.role,
        subtitle: lead.period ?? '',
        projectOrOrg: lead.organization,
        period: lead.period,
        highlights: lead.highlights ?? [],
        tags: ['15-Member Team', '2,000+ Attendees', 'Event Ops'],
        backdrop: makeMeshBackdrop(c1, c2, c3, c4),
        accent: accents[0],
      });
    }

    hackathons.forEach((hack, idx) => {
      const [c1, c2, c3, c4] = palettes[(idx + 1) % palettes.length];
      list.push({
        id: `hack-${hack.event}`,
        kind: 'hackathon',
        kicker: 'Hackathon / Exhibition',
        title: hack.event,
        subtitle: hack.subtitle,
        projectOrOrg: hack.project,
        badge: hack.badge,
        role: hack.role,
        description: hack.description,
        highlights: hack.highlights,
        tags: hack.tags,
        backdrop: makeMeshBackdrop(c1, c2, c3, c4),
        accent: accents[(idx + 1) % accents.length],
      });
    });

    return list;
  }, [isDark]);

  const transition = reduceMotion
    ? { duration: 0.01 }
    : { duration: 0.62, ease: FRAMER_EASE };

  const toggleFlip = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="leadership" className="py-24 bg-transparent overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Leadership & Hackathons"
          subtitle="Select any card to expand it — click the expanded card to flip between summary and full details."
        />

        {/* Desktop: Framer-style horizontal expanding flex-accordion + 3D flip */}
        <div
          className="hidden lg:flex gap-[18px] w-full max-w-6xl mx-auto h-[500px] p-5 rounded-[34px] border border-border/80 bg-card/55 dark:bg-card/45 backdrop-blur-md"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isHovered = idx === hoveredIndex && !isActive;
            const isFlipped = Boolean(flippedMap[item.id]);

            return (
              <motion.div
                key={item.id}
                initial={false}
                animate={{ flexGrow: isActive ? 3.8 : 1 }}
                transition={transition}
                onHoverStart={() => !reduceMotion && setHoveredIndex(idx)}
                onHoverEnd={() => !reduceMotion && setHoveredIndex(-1)}
                onClick={() => {
                  if (!isActive) {
                    setActiveIndex(idx);
                  } else {
                    toggleFlip(item.id);
                  }
                }}
                style={{
                  flexBasis: 0,
                  minWidth: 0,
                  perspective: 1200,
                }}
                className={`relative h-full rounded-[24px] overflow-hidden isolate border border-border/80 ${
                  isActive ? 'cursor-pointer' : 'cursor-pointer'
                }`}
              >
                {/* Background artwork */}
                <motion.img
                  src={item.backdrop}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  initial={false}
                  animate={{ scale: isActive ? 1 : isHovered ? 1.03 : 1.06 }}
                  transition={transition}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none"
                />

                {/* Dark scrim on collapsed strips */}
                <motion.div
                  initial={false}
                  animate={{ opacity: isActive ? 0.25 : 0.72 }}
                  transition={transition}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/25"
                />

                {/* Collapsed vertical label */}
                <motion.div
                  initial={false}
                  animate={{ opacity: isActive ? 0 : 1 }}
                  transition={transition}
                  style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  className="pointer-events-none absolute left-5 bottom-[72px] text-white font-editorial text-sm font-semibold tracking-tight whitespace-nowrap"
                >
                  {item.title}
                </motion.div>

                {/* Active expanded 3D Flip Card */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? '0%' : '12%',
                  }}
                  transition={transition}
                  className={`relative z-10 h-full w-full p-6 ${
                    isActive ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={
                      reduceMotion
                        ? { duration: 0.01 }
                        : { type: 'spring', stiffness: 220, damping: 24 }
                    }
                    style={{ transformStyle: 'preserve-3d' }}
                    className="relative h-full w-full"
                  >
                    {/* Front Face (Main title + badge + project/club) */}
                    <div
                      style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                      className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/15 bg-card/90 dark:bg-[#0e0c18]/88 backdrop-blur-xl p-6"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-xs font-mono text-purple-700 dark:text-purple-200">
                            {item.kind === 'leadership' ? <Users size={13} /> : <Trophy size={13} />}
                            {item.kicker}
                          </span>
                          {item.badge && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                              <Award size={12} /> {item.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="font-editorial text-3xl font-semibold tracking-tight text-card-foreground mb-3">
                          {item.title}
                        </h3>

                        <p className="text-base font-medium text-purple-700 dark:text-purple-300 leading-snug">
                          {item.projectOrOrg}
                        </p>

                        {item.period && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground mt-3">
                            <Calendar size={12} /> {item.period}
                          </span>
                        )}
                      </div>

                      {/* Framer-style frosted bottom drawer cue */}
                      <div className="pt-4 border-t border-border/70 flex items-center justify-between gap-2 pr-12">
                        <span className="text-xs font-mono text-muted-foreground">
                          0{idx + 1} / 0{items.length}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-600 dark:text-purple-300">
                          <RotateCw size={12} /> Click card to flip for details
                        </span>
                      </div>
                    </div>

                    {/* Back Face (All details) */}
                    <div
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                      className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/15 bg-card/95 dark:bg-[#0e0c18]/95 backdrop-blur-xl p-6 overflow-y-auto"
                    >
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                          <h3 className="font-editorial text-xl font-semibold tracking-tight text-card-foreground">
                            {item.title}
                          </h3>
                          {item.badge && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                              <Award size={11} /> {item.badge}
                            </span>
                          )}
                        </div>

                        {item.subtitle && (
                          <p className="text-xs font-mono text-muted-foreground mb-2">
                            {item.subtitle}
                          </p>
                        )}

                        <p className="text-sm font-semibold text-purple-700 dark:text-purple-300 mb-1">
                          {item.projectOrOrg}
                        </p>

                        {item.role && (
                          <p className="text-xs font-mono text-muted-foreground mb-2.5">
                            <span className="text-card-foreground font-semibold">Role:</span> {item.role}
                          </p>
                        )}

                        {item.description && (
                          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                            {item.description}
                          </p>
                        )}

                        <ul className="space-y-1.5 mb-3">
                          {item.highlights.map((point, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
                            >
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-border/70 flex flex-wrap items-center justify-between gap-2 pr-12">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted/70 border border-border text-card-foreground/85"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground">
                          <RotateCw size={11} /> Flip back
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Framer circular + / x toggle button */}
                <motion.button
                  type="button"
                  aria-label={isActive ? `Collapse ${item.title}` : `Expand ${item.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isActive) {
                      setActiveIndex((prev) => (prev + 1) % items.length);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  initial={false}
                  animate={{ rotate: isActive ? 45 : 0 }}
                  whileHover={reduceMotion ? undefined : { scale: 1.06 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                  transition={transition}
                  className={`absolute bottom-5 right-5 z-20 flex h-9 w-9 items-center justify-center rounded-full shadow-md transition-colors ${
                    isActive
                      ? 'bg-foreground/10 text-foreground hover:bg-foreground/20'
                      : 'bg-white/90 text-[#1D1D1F] hover:bg-white'
                  }`}
                >
                  <Plus size={16} strokeWidth={2.4} />
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet: Vertical expandable accordion + 3D flip */}
        <div className="lg:hidden space-y-4 max-w-2xl mx-auto">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isFlipped = Boolean(flippedMap[item.id]);

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-border bg-card/85 dark:bg-[#0e0c18]/85 backdrop-blur-md overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isActive ? -1 : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[11px] font-mono text-purple-600 dark:text-purple-300 uppercase">
                        {item.kicker}
                      </span>
                      {item.badge && (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-editorial text-lg font-semibold text-card-foreground">
                      {item.title}
                    </h3>
                    <p className="text-xs text-purple-700 dark:text-purple-300 truncate">
                      {item.projectOrOrg}
                    </p>
                  </div>
                  <motion.span
                    animate={{ rotate: isActive ? 45 : 0 }}
                    transition={transition}
                    className="shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-foreground"
                  >
                    <Plus size={15} />
                  </motion.span>
                </button>

                {isActive && (
                  <div className="px-5 pb-5" style={{ perspective: 1000 }}>
                    <motion.div
                      role="button"
                      tabIndex={0}
                      onClick={() => toggleFlip(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleFlip(item.id);
                        }
                      }}
                      animate={{ rotateY: isFlipped ? 180 : 0 }}
                      transition={
                        reduceMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 220, damping: 24 }
                      }
                      style={{ transformStyle: 'preserve-3d' }}
                      className="relative grid w-full cursor-pointer"
                    >
                      {/* Mobile Front */}
                      <div
                        style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                        className="col-start-1 row-start-1 rounded-xl border border-border/80 bg-background/50 p-4 flex flex-col justify-between"
                      >
                        <div>
                          <h4 className="font-editorial text-xl font-semibold text-card-foreground mb-1.5">
                            {item.title}
                          </h4>
                          <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
                            {item.projectOrOrg}
                          </p>
                          {item.period && (
                            <p className="text-xs font-mono text-muted-foreground mt-2">{item.period}</p>
                          )}
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-purple-600 dark:text-purple-300">
                          <RotateCw size={12} /> Tap to flip for full details
                        </span>
                      </div>

                      {/* Mobile Back */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="col-start-1 row-start-1 rounded-xl border border-border/80 bg-background/80 p-4"
                      >
                        {item.subtitle && (
                          <p className="text-[11px] font-mono text-muted-foreground mb-1.5">
                            {item.subtitle}
                          </p>
                        )}
                        {item.role && (
                          <p className="text-xs font-mono text-muted-foreground mb-2">
                            <span className="text-card-foreground font-semibold">Role:</span> {item.role}
                          </p>
                        )}
                        {item.description && (
                          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                            {item.description}
                          </p>
                        )}
                        <ul className="space-y-1.5 mb-3">
                          {item.highlights.map((point, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted/70 border border-border"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground">
                          <RotateCw size={11} /> Tap to flip back
                        </span>
                      </div>
                    </motion.div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
