import React, { useMemo } from 'react';
import SectionHeading from './ui/SectionHeading';
import VideoRibbonSkills from './VideoRibbonSkills';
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
    <section id="skills" className="pt-24 pb-16 bg-muted/20 dark:bg-white/[0.02] overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6 mb-10">
        <SectionHeading
          title="Technical Skills"
          subtitle="Scroll through the 3D video ribbon, or click any highlighted skill below to filter matching projects."
          align="center"
        />

        <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
          {skillCategories.flatMap((category) =>
            category.skills.map((skill) => {
              const usedIn = projectsBySkill.get(skill);
              const tooltipText = usedIn ? `Used in: ${usedIn.join(', ')}` : null;
              const isSelected =
                normalizedSelected !== null &&
                normalizeTechName(skill) === normalizedSelected;

              return (
                <button
                  key={`${category.title}-${skill}`}
                  type="button"
                  onClick={() => onSkillSelect?.(skill)}
                  aria-pressed={isSelected}
                  title={tooltipText ?? `Filter projects by ${skill}`}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                    isSelected
                      ? 'bg-purple-600 border-purple-600 text-white shadow-sm'
                      : tooltipText
                        ? 'bg-purple-500/10 border-purple-500/25 text-purple-700 dark:text-purple-300 hover:border-purple-500/60'
                        : 'bg-card/80 border-border text-card-foreground/90 hover:border-purple-500/40'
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
              );
            })
          )}
        </div>
      </div>

      <VideoRibbonSkills />
    </section>
  );
};

export default Skills;
