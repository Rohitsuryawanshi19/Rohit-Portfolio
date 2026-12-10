export interface LeadershipRole {
  role: string;
  organization: string;
  period?: string;
  highlights?: string[];
}

export interface HackathonItem {
  event: string;
  team: string;
  project: string;
  role: string;
}

export const leadershipRoles: LeadershipRole[] = [
  {
    role: 'Event Management Lead',
    organization: 'VIT Clubs',
    period: 'Mar 2024 – Sep 2025',
  },
  {
    role: 'Event Lead',
    organization: 'Marathi Club',
    period: 'Mar 2024 – Sep 2025',
    highlights: [
      'Led a 15-member team to plan and execute event logistics, participant registration, and on-ground coordination.',
      'Drove community engagement and outreach, helping events reach 2,000+ attendees.',
      'Coordinated responsibilities, schedules, and communication across the team to keep events running smoothly.',
      'Ran club events promoting Marathi culture and campus community participation.',
    ],
  },
];

export const hackathons: HackathonItem[] = [
  {
    event: 'VITB-JHU Health-Hack 2026',
    team: 'Team Murphy',
    project: 'Mental-Health Accessibility Platform',
    role: 'Backend, AI chatbot, testing',
    // TODO(rohit): add repo/demo link or outcome if available
  },
];
