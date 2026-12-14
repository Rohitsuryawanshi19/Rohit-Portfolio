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
    role: 'AI/ML & Advanced Software Engineering Intern',
    company: 'MPOnline Limited',
    location: 'Bhopal',
    period: 'May 2026 – Jul 2026',
    description:
      'Completed a project-based internship covering the full machine learning workflow, from data preprocessing and model evaluation to neural networks, alongside frontend, SQL and version-control work across 12 projects.',
    achievements: [
      'Implemented supervised and unsupervised models (Linear, Polynomial and Logistic Regression, KNN, Decision Tree, Random Forest, SVM, K-Means with PCA) using Scikit-learn.',
      'Built ANN (handwritten digit recognition) and CNN (image classification) models with TensorFlow/Keras.',
      'Evaluated models with verified results: 94.73% accuracy (KNN, breast cancer) and 87.41% (Random Forest vs 77.89% Decision Tree, employee attrition), with R² = 0.7833 on insurance cost prediction.',
      'Developed a frontend task manager and landing page, designed a relational SQL schema, and managed projects on Git/GitHub, with Flask-based model serving concepts.',
    ],
  },
  {
    role: 'AI-ML Intern',
    company: 'BharatSkillz Pvt. Ltd.',
    location: 'Gurugram, hybrid',
    period: 'May 2025 – Jul 2025',
    description:
      'Worked on sequence modeling, computer vision workflows, data pipelines, and model evaluation for deployment.',
    achievements: [
      'Implemented supervised, unsupervised, and CNN/RNN sequence modeling workflows for predictive modeling tasks.',
      'Explored Transformer and Generative AI architectures alongside computer vision and object detection workflows.',
      'Executed data preprocessing, cleaning, and feature engineering pipelines across structured and visual datasets.',
      'Validated model reliability with evaluation metrics and prepared trained ML models for real-world deployment.',
    ],
  },
];
