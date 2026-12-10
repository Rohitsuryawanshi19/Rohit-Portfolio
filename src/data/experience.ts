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
    location: 'Gurugram, hybrid',
    period: 'May 2025 – Jul 2025',
    description:
      'Worked on sequence modeling, computer vision workflows, data pipelines, and model evaluation for deployment.',
    achievements: [
      // TODO(rohit): add metric
      'Implemented supervised, unsupervised, and CNN/RNN sequence modeling workflows for predictive modeling tasks.',
      // TODO(rohit): add metric
      'Explored Transformer and Generative AI architectures alongside computer vision and object detection workflows.',
      // TODO(rohit): add metric
      'Executed data preprocessing, cleaning, and feature engineering pipelines across structured and visual datasets.',
      // TODO(rohit): add metric
      'Validated model reliability with evaluation metrics and prepared trained ML models for real-world deployment.',
    ],
  },
];
