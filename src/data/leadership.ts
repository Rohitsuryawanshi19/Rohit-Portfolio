export interface LeadershipRole {
  role: string;
  organization: string;
  period?: string;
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
    // TODO(rohit): add period if applicable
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
