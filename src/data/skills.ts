export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['Python', 'C++', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frontend',
    skills: ['React.js', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Radix UI', 'Responsive Web Design'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'REST APIs', 'PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    title: 'AI/ML & CV',
    skills: ['TensorFlow', 'scikit-learn', 'OpenCV', 'MediaPipe', 'YOLOv8'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'Web Deployment'],
  },
];
