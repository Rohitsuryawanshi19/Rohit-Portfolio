import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import { experiences, type ExperienceItem } from '../data/experience';
import { useTheme } from '../context/useTheme';

interface ExperienceProgramCardProps {
  exp: ExperienceItem;
  index: number;
  isDark: boolean;
  reduceMotion: boolean;
}

const ExperienceProgramCard: React.FC<ExperienceProgramCardProps> = ({
  exp,
  index,
  isDark,
  reduceMotion,
}) => {
  const [hovered, setHovered] = useState(false);
  const canAnimate = !reduceMotion;
  const isLifted = canAnimate && hovered;
  const cardIndex = String(index + 1).padStart(2, '0');

  const cardBackground = isDark
    ? isLifted
      ? 'linear-gradient(145deg, rgba(32, 26, 48, 0.94) 0%, rgba(15, 13, 24, 0.94) 100%)'
      : 'linear-gradient(145deg, rgba(22, 19, 34, 0.88) 0%, rgba(12, 11, 18, 0.88) 100%)'
    : isLifted
      ? 'linear-gradient(145deg, #ffffff 0%, #f5f3ff 100%)'
      : 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 247, 253, 0.95) 100%)';

  const shimmerGradient = isDark
    ? 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.03) 30%, rgba(168,85,247,0.22) 50%, rgba(96,165,250,0.12) 70%, transparent 100%)'
    : 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 30%, rgba(126,34,206,0.14) 50%, rgba(37,99,235,0.08) 70%, transparent 100%)';

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: cardBackground,
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: isLifted
          ? isDark
            ? 'rgba(168, 85, 247, 0.45)'
            : 'rgba(126, 34, 206, 0.35)'
          : isDark
            ? 'rgba(255, 255, 255, 0.08)'
            : 'rgba(24, 24, 27, 0.1)',
        transform: isLifted ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: isLifted
          ? isDark
            ? '0 0 28px rgba(139, 92, 246, 0.24)'
            : '0 14px 32px -8px rgba(126, 34, 206, 0.18)'
          : '0 0 0 rgba(0, 0, 0, 0)',
        transition: canAnimate
          ? 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 400ms ease, background 400ms ease, border-color 400ms ease'
          : 'none',
      }}
      className="relative isolate overflow-hidden rounded-2xl p-6 sm:p-8 h-full flex flex-col backdrop-blur-md"
    >
      {/* Diagonal Shimmer Sweep (Programs reference) */}
      {canAnimate && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-20%',
            left: '-20%',
            width: '45%',
            height: '140%',
            zIndex: 1,
            pointerEvents: 'none',
            background: shimmerGradient,
            opacity: hovered ? 1 : 0,
            transform: hovered
              ? 'translateX(280%) skewX(-18deg)'
              : 'translateX(-120%) skewX(-18deg)',
            transition:
              'transform 900ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease',
          }}
        />
      )}

      <div className="relative z-[2] flex flex-col h-full">
        <div className="flex flex-wrap justify-between items-start gap-4 mb-5">
          <div className="flex items-start gap-3.5">
            <div
              aria-hidden="true"
              className="w-12 h-12 rounded-[14px] bg-purple-500/10 border border-purple-500/25 flex items-center justify-center shrink-0 transition-transform duration-300"
              style={{
                transform: isLifted ? 'scale(1.06)' : 'scale(1)',
              }}
            >
              <Briefcase className="text-purple-600 dark:text-purple-400" size={20} />
            </div>
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-card-foreground">
                {exp.role}
              </h3>
              <p className="text-purple-700 dark:text-purple-300 font-semibold mt-1">
                {exp.company}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-card-foreground bg-muted/80 px-3 py-1 rounded-full border border-border">
              <MapPin size={14} className="text-purple-600 dark:text-purple-400" />
              {exp.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border">
              <Calendar size={14} />
              {exp.period}
            </span>
          </div>
        </div>

        <p className="text-muted-foreground mb-6 leading-relaxed text-sm sm:text-base">
          {exp.description}
        </p>

        <ul className="grid sm:grid-cols-2 gap-4 mt-auto">
          {exp.achievements.map((item, j) => (
            <li
              key={j}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-card-foreground/90 leading-relaxed"
            >
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-mono text-purple-600 dark:text-purple-400">
          <span>INTERNSHIP</span>
          <span className="font-semibold">{cardIndex}</span>
        </div>
      </div>
    </motion.article>
  );
};

const Experience: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section id="experience" className="py-24 bg-muted/20 dark:bg-white/[0.02] overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Experience"
          subtitle="Applied machine learning and computer vision internship experience."
        />

        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {experiences.map((exp, i) => (
            <ExperienceProgramCard
              key={`${exp.company}-${i}`}
              exp={exp}
              index={i}
              isDark={isDark}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
