import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import HoloCard from './HoloCard';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';
import { getShortProjectName, normalizeTechName } from '../lib/tech';

interface SkillsProps {
  selectedSkill?: string | null;
  onSkillSelect?: (skill: string) => void;
}

const Skills: React.FC<SkillsProps> = ({ selectedSkill, onSkillSelect }) => {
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

  const normalizedSelected = selectedSkill ? normalizeTechName(selectedSkill) : null;

  return (
    <section id="skills" className="py-24 bg-muted/20 dark:bg-white/[0.02] overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Technical Skills"
          subtitle="Core languages, frameworks, and tools — click any highlighted skill to filter matching projects."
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
              <HoloCard
                preset="bursts"
                overflowVisible
                radius={16}
                tiltMax={8}
                hoverScale={1.02}
                intensity={0.55}
                glare={0.35}
                edgeSparkle={0.6}
                shadow={false}
                className="border border-border border-t-2 border-t-purple-500/40 bg-card/85 dark:bg-card/75 backdrop-blur-md p-7"
              >
                <h3 className="font-editorial text-lg font-semibold tracking-tight text-card-foreground mb-5 pb-3.5 border-b border-border">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => {
                    const usedIn = projectsBySkill.get(skill);
                    const tooltipText = usedIn ? `Used in: ${usedIn.join(', ')}` : null;
                    const isSelected =
                      normalizedSelected !== null &&
                      normalizeTechName(skill) === normalizedSelected;

                    return (
                      <div key={skill} className="relative group inline-flex">
                        <button
                          type="button"
                          onClick={() => onSkillSelect?.(skill)}
                          aria-pressed={isSelected}
                          aria-label={tooltipText ? `${skill} (${tooltipText})` : `Filter projects by ${skill}`}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                            isSelected
                              ? 'bg-purple-600 border-purple-600 text-white shadow-sm'
                              : tooltipText
                                ? 'bg-purple-500/10 border-purple-500/25 text-purple-700 dark:text-purple-300 hover:border-purple-500/60'
                                : 'bg-muted/70 border-border text-card-foreground/90 hover:border-purple-500/40'
                          }`}
                        >
                          <span>{skill}</span>
                          {tooltipText && (
                            <span
                              aria-hidden="true"
                              className={`w-1.5 h-1.5 rounded-full ${
                                isSelected ? 'bg-white' : 'bg-purple-600 dark:bg-purple-400'
                              }`}
                            />
                          )}
                        </button>

                        {tooltipText && (
                          <div
                            role="tooltip"
                            className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 absolute bottom-full left-0 sm:left-1/2 sm:-translate-x-1/2 mb-2 px-2.5 py-1 rounded-md bg-foreground text-background text-[11px] font-mono max-w-[240px] sm:max-w-none sm:whitespace-nowrap shadow-lg z-30"
                          >
                            {tooltipText}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </HoloCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
