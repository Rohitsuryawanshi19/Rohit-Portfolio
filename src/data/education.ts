export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  status?: string;
  grade: string;
  description: string[];
}

export const educationData: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    // TODO(rohit): confirm VIT campus (Bhopal or Vellore)
    institution: 'VIT (Vellore Institute of Technology)',
    duration: 'Sep 2023 – May 2027 (Expected)',
    status: 'Final Year',
    grade: 'CGPA: 8.61',
    description: [
      'Final year student with all 8 semesters completed.',
      'Core focus across Data Structures & Algorithms, Artificial Intelligence, Machine Learning, and Full-Stack Development.',
    ],
  },
];
