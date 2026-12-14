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
    institution: 'Vellore Institute of Technology, Bhopal',
    duration: 'Sep 2023 – May 2027 (Expected)',
    status: 'Final Year',
    grade: 'CGPA: 8.61',
    description: [
      'Final year student with all 8 semesters completed.',
      'Core focus across Data Structures & Algorithms, Artificial Intelligence, Machine Learning, and Full-Stack Development.',
    ],
  },
  {
    degree: 'Higher Secondary Certificate (HSC), Class 12',
    institution: 'Matoshree Jr. College, Eklahere, Nashik',
    duration: '2023',
    status: 'COMPLETED',
    grade: 'SCORE: 75.33%',
    description: [
      'Completed higher secondary education with 75.33% under the Maharashtra State Board of Secondary and Higher Secondary Education.',
      'College located in Eklahere, Nashik, Maharashtra.',
    ],
  },
  {
    degree: 'Secondary School Certificate (SSC), Class 10',
    institution: 'New Maratha Highschool, Nashik',
    duration: '2021',
    status: 'COMPLETED',
    grade: 'SCORE: 95.20%',
    description: [
      'Completed secondary education with 95.20% under the Maharashtra State Board of Secondary and Higher Secondary Education.',
      'School located in Nashik, Maharashtra.',
    ],
  },
];
