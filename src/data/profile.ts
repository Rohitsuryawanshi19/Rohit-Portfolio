import { SITE_URL } from '../config/site';

export interface SocialLink {
  label: 'GitHub' | 'LinkedIn' | 'X' | 'Email';
  href: string;
}

export interface AboutProofCard {
  id: 'cv' | 'backend' | 'realtime' | 'testing';
  title: string;
  proof: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  brandShort: string;
  headline: string;
  roles: string[];
  summary: string;
  highlights: string[];
  aboutParagraphs: string[];
  aboutProofCards: AboutProofCard[];
  email: string;
  github: string;
  linkedin: string;
  x: string;
  siteUrl: string;
  resumePath: string;
  resumeDownloadName: string;
  photoPath: string;
  location: string;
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
    'Full-Stack Engineer',
    'AI/ML Engineer',
    'Computer Vision Developer',
  ],
  summary:
    'Building end-to-end web applications and applied computer vision / ML systems designed for low latency and production reliability.',
  highlights: [
    '99.11% accurate sign-language recognizer',
    '5-portal healthcare platform, 75+ tests',
    'Adaptive 4-lane traffic signals',
  ],
  aboutParagraphs: [
    'Final-year B.Tech Computer Science Engineering student at Vellore Institute of Technology, Bhopal (2027), with all 8 semesters completed and an 8.61 CGPA.',
    'I build applied computer vision and ML systems alongside full-stack web apps — from low-latency inference pipelines to multi-portal backends and tested APIs.',
    'Currently looking for SDE, AI/ML, or full-stack engineering roles where I can ship reliable production software, and I am ready to relocate.',
  ],
  aboutProofCards: [
    {
      id: 'cv',
      title: 'Computer Vision',
      proof: 'SignSense: 66,571 samples, 6.19 ms inference',
    },
    {
      id: 'backend',
      title: 'Backend Systems',
      proof: 'CareFlow: 23 models, 5 portals',
    },
    {
      id: 'realtime',
      title: 'Real-Time Systems',
      proof: 'TraffIQ: YOLOv8 + ByteTrack',
    },
    {
      id: 'testing',
      title: 'Testing Mindset',
      proof: '75 + 24 tests, 12-step E2E',
    },
  ],
  // Email confirmed from latest resume PDF
  email: 'rohitks1905@gmail.com',
  github: 'https://github.com/Rohitsuryawanshi19',
  linkedin: 'https://www.linkedin.com/in/rohit-suryawanshi-54147228a/',
  x: 'https://x.com/Rohitttt_05',
  siteUrl: SITE_URL,
  resumePath: '/Rohit_Suryawanshi_Resume.pdf',
  resumeDownloadName: 'Rohit_Suryawanshi_Resume.pdf',
  photoPath: '/rohit-photo.jpg',
  location: 'Open to relocate',
  availability: 'Open to SDE / AI-ML / full-stack roles — 2027 graduate, ready to relocate',
  openToWork: true,
  socials: [
    { label: 'GitHub', href: 'https://github.com/Rohitsuryawanshi19' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohit-suryawanshi-54147228a/' },
    { label: 'X', href: 'https://x.com/Rohitttt_05' },
    { label: 'Email', href: 'mailto:rohitks1905@gmail.com' },
  ],
};
