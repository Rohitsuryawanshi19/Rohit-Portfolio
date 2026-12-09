export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: 'AI-ML Intern',
    company: 'BharatSkillz Pvt. Ltd.',
    location: 'Gurugram, India (Hybrid)',
    period: 'May 2025 – Jul 2025',
    description:
      'Worked on predictive modeling, computer vision workflows, and model evaluation for real-world deployment.',
    achievements: [
      // TODO(rohit): add metric
      'Implemented supervised and unsupervised machine learning algorithms for predictive modeling and data analysis.',
      // TODO(rohit): add metric
      'Developed computer vision and object detection workflows as a foundation for real-time tracking.',
      // TODO(rohit): add metric
      'Applied model evaluation techniques and performance metrics to validate model reliability for real-world use.',
    ],
  },
];
