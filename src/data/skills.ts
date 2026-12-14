export interface SkillCategory {
  title: string;
  accent: string;
  glow: string;
  accentSecondary: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    accent: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.35)',
    accentSecondary: '#c084fc',
    skills: ['Python', 'C++', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frontend',
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.35)',
    accentSecondary: '#60a5fa',
    skills: ['React.js', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Radix UI', 'Responsive Web Design'],
  },
  {
    title: 'Backend',
    accent: '#10b981',
    glow: 'rgba(16, 185, 129, 0.35)',
    accentSecondary: '#34d399',
    skills: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'Databases',
    accent: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.35)',
    accentSecondary: '#fbbf24',
    skills: ['PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    title: 'Frameworks',
    accent: '#ec4899',
    glow: 'rgba(236, 72, 153, 0.35)',
    accentSecondary: '#f472b6',
    skills: ['Flask', 'React', 'Vite', 'Tailwind CSS', 'TensorFlow'],
  },
  {
    title: 'Libraries & Tools',
    accent: '#6366f1',
    glow: 'rgba(99, 102, 241, 0.35)',
    accentSecondary: '#818cf8',
    skills: [
      'Web Deployment',
      'Git',
      'Radix UI',
      'Framer Motion',
      'NumPy',
      'scikit-learn',
      'OpenCV',
      'MediaPipe',
      'YOLOv8',
    ],
  },
];
