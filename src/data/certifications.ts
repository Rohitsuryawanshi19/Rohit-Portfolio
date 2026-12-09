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
    // TODO(rohit): add credential URL and date if available
  },
  {
    title: 'Master Data Management for Beginners',
    org: 'TCS iON',
    // TODO(rohit): add credential URL and date if available
  },
  {
    title: 'The Bits and Bytes of Computer Networking',
    // TODO(rohit): add issuing org, credential URL, and date if available
  },
  {
    title: 'Machine Learning',
    org: 'NPTEL',
    // TODO(rohit): add credential URL and date if available
  },
  {
    title: 'T-Hub Workshop',
    // TODO(rohit): add org/topic, credential URL, and date if available
  },
];
