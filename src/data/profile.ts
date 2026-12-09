import { SITE_URL } from '../config/site';

export interface SocialLink {
  label: 'GitHub' | 'LinkedIn' | 'X' | 'Email';
  href: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  brandShort: string;
  headline: string;
  roles: string[];
  summary: string;
  aboutParagraphs: string[];
  email: string;
  github: string;
  linkedin: string;
  x: string;
  siteUrl: string;
  resumePath: string;
  photoPath: string;
  availability: string;
  openToWork: boolean;
  socials: SocialLink[];
}

export const profile: Profile = {
  name: 'Rohit Suryawanshi',
  firstName: 'ROHIT',
  lastName: 'SURYAWANSHI',
  brandShort: 'Rohit S.',
  headline: 'Full-Stack + AI/ML Engineer',
  roles: [
    'Full-Stack + AI/ML Engineer',
    'AI & Machine Learning Developer',
    'Computer Vision Engineer',
    'Backend & API Developer',
  ],
  summary:
    'Building end-to-end web platforms and applied AI/ML systems — from real-time computer vision pipelines to full-stack applications.',
  aboutParagraphs: [
    'Final-year B.Tech Computer Science Engineering student at VIT (2027), focused on building practical full-stack web applications and applied AI/ML systems.',
    'My work spans computer vision, deep learning, and backend engineering — turning models and data pipelines into responsive, usable products.',
  ],
  // TODO(rohit): confirm email address
  email: 'rohitks1905@gmail.com',
  github: 'https://github.com/Rohitsuryawanshi19',
  linkedin: 'https://www.linkedin.com/in/rohit-suryawanshi-54147228a/',
  x: 'https://x.com/Rohitttt_05',
  siteUrl: SITE_URL,
  resumePath: '/resume.pdf',
  photoPath: '/rohit-photo.jpg',
  availability: 'Open to SDE / AI-ML / full-stack roles — 2027 graduate, ready to relocate',
  openToWork: true,
  socials: [
    { label: 'GitHub', href: 'https://github.com/Rohitsuryawanshi19' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohit-suryawanshi-54147228a/' },
    { label: 'X', href: 'https://x.com/Rohitttt_05' },
    { label: 'Email', href: 'mailto:rohitks1905@gmail.com' },
  ],
};
