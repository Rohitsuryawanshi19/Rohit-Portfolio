import React from 'react';
import VideoRibbonSkills from './VideoRibbonSkills';

interface SkillsProps {
  selectedSkill?: string | null;
  onSkillSelect?: (skill: string) => void;
}

const Skills: React.FC<SkillsProps> = ({ selectedSkill, onSkillSelect }) => {
  return (
    <section id="skills" className="bg-transparent overflow-x-clip">
      <VideoRibbonSkills selectedSkill={selectedSkill} onSkillSelect={onSkillSelect} />
    </section>
  );
};

export default Skills;
