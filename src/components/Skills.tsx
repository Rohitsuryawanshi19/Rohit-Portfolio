import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';

function normalizeTechName(value: string): string {
  return value.trim().toLowerCase().replace(/\.js$/, '');
}

function getShortProjectName(title: string): string {
  const dashIndex = title.indexOf(' — ');
  const base = dashIndex > 0 ? title.slice(0, dashIndex) : title;
  if (base === 'SignSense Studio') return 'SignSense';
  if (base === 'EdTech CRM & Inquiry System') return 'EdTech CRM';
  return base;
}

const Skills: React.FC = () => {
  const projectsBySkill = useMemo(() => {
    const map = new Map<string, string[]>();

    for (const category of skillCategories) {
      for (const skill of category.skills) {
        const normalizedSkill = normalizeTechName(skill);
        const matched = projects
          .filter((project) =>
            project.stack.some((tech) => normalizeTechName(tech) === normalizedSkill)
          )
          .map((project) => getShortProjectName(project.title));

        if (matched.length > 0) {
          map.set(skill, matched);
        }
      }
    }

    return map;
  }, []);

  return (
    <section id="skills" className="py-24 bg-muted/40 dark:bg-muted/20">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Technical Skills"
          subtitle="Core languages, frameworks, and tools — hover a highlighted skill to see where I used it."
          align="center"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-6xl mx-auto">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
            >
              <GlassCard
                overflowVisible
                className="p-7 h-full border-t-2 border-t-purple-500/30"
              >
                <h3 className="text-lg font-bold text-card-foreground mb-5 pb-3.5 border-b border-border">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => {
                    const usedIn = projectsBySkill.get(skill);
                    const tooltipText = usedIn ? `Used in: ${usedIn.join(', ')}` : null;

                    return (
                      <div key={skill} className="relative group inline-flex">
                        <span
                          tabIndex={tooltipText ? 0 : undefined}
                          aria-label={tooltipText ? `${skill} (${tooltipText})` : undefined}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                            tooltipText
                              ? 'bg-purple-500/10 border-purple-500/25 text-purple-700 dark:text-purple-300 hover:border-purple-500/60 focus:outline-none focus:ring-2 focus:ring-purple-500/40 cursor-default'
                              : 'bg-muted/70 border-border text-card-foreground/90 hover:border-purple-500/40'
                          }`}
                        >
                          <span>{skill}</span>
                          {tooltipText && (
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400"
                            />
                          )}
                        </span>

                        {tooltipText && (
                          <div
                            role="tooltip"
                            className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded-md bg-foreground text-background text-[11px] font-mono whitespace-nowrap shadow-lg z-30"
                          >
                            {tooltipText}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
