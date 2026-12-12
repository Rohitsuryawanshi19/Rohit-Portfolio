export interface NowItem {
  title: string;
  status: string;
  detail: string;
}

// TODO(rohit): update items and lastUpdated whenever your active focus changes
export const nowData = {
  lastUpdated: 'Dec 2026',
  items: [
    {
      title: 'TraffIQ demo recording & walkthrough',
      status: 'In Progress',
      detail:
        'Preparing end-to-end 4-lane YOLOv8 + ByteTrack video runs for the case study.',
    },
    {
      title: '2027 SDE / AI-ML role readiness',
      status: 'Active',
      detail:
        'Polishing applied CV inference pipelines, backend test suites, and deployment docs.',
    },
    {
      title: 'Portfolio speed & accessibility polish',
      status: 'Shipping',
      detail:
        'Tuning code-splitting, keyboard navigation, and mobile Lighthouse performance.',
    },
  ] satisfies NowItem[],
};
