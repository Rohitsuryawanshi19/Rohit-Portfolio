export interface CertificationItem {
  title: string;
  org?: string;
  date?: string;
  url?: string;
}

export const certifications: CertificationItem[] = [
  {
    title: 'Insights on Computational Data Science',
    org: 'Indiana University (IU Indianapolis)',
  },
  {
    title: 'Master Data Management for Beginners',
    org: 'TCS iON',
  },
  {
    title: 'The Bits and Bytes of Computer Networking',
  },
  {
    title: 'Machine Learning',
    org: 'NPTEL',
  },
  {
    title: 'T-Hub Workshop',
  },
  {
    title: 'Marketing Analytics',
    org: 'NPTEL',
    date: 'Verified Course / Workshop',
  },
  {
    title: 'MATLAB for Data Processing and Visualization',
    org: 'MathWorks',
    date: 'Verified Course / Workshop',
  },
];
