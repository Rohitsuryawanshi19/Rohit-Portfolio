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
    location: 'Gurugram (Hybrid)',
    period: 'May 2025 – Jul 2025',
    description:
      'Worked on deep learning architectures, generative AI workflows, and end-to-end machine learning pipelines.',
    achievements: [
      // TODO(rohit): add metric
      'Implemented CNN and RNN architectures for sequence modeling tasks.',
      // TODO(rohit): add metric
      'Explored Transformer architectures and Generative AI models for text generation.',
      // TODO(rohit): add metric
      'Optimized data preprocessing and feature engineering workflows for model training.',
      // TODO(rohit): add metric
      'Collaborated on real-world ML deployment strategies and inference workflows.',
    ],
  },
];
