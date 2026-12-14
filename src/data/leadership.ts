export interface LeadershipRole {
  role: string;
  organization: string;
  period?: string;
  highlights?: string[];
}

export interface HackathonItem {
  event: string;
  subtitle: string;
  badge?: string;
  team: string;
  project: string;
  role: string;
  description: string;
  highlights: string[];
  tags: string[];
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
    event: 'Techathon 4.0',
    subtitle: 'Organized by EY · VIT Bhopal University · 2024',
    badge: 'Runner-Up',
    team: 'Runner-Up',
    project: 'Smart Technology for Road Accident Prevention',
    role: 'Team Member',
    description:
      'A concept solution to reduce road accidents using vehicle safety systems (AEB, lane-keeping, adaptive cruise control), V2X communication, smart traffic management and predictive analytics on accident data.',
    highlights: [
      'Proposed ADAS, V2X and smart-infrastructure approaches to cut human-error accidents.',
      'Presented a vision and mission for safer, more efficient transport.',
      'Secured the Runner-Up position.',
    ],
    tags: ['ADAS', 'V2X', 'Predictive Analytics', 'Smart Traffic Management'],
  },
  {
    event: 'Smart India Hackathon (SIH) 2025',
    subtitle: 'Team Mobility-Minds · Problem Statement 25013, Government of Punjab',
    badge: 'Advanced to Round 3',
    team: 'Team Mobility-Minds',
    project: 'NavBus – Real-Time Bus Tracker for Small Cities',
    role: 'Team Leader, Project Manager & Backend Lead',
    description:
      'A low-cost real-time bus tracking platform for tier-2 cities. GPS-enabled buses send live data to a cloud backend, and commuters see live location, ETA and crowd levels in the app. Authorities get analytics, and an SMS fallback covers low-network areas.',
    highlights: [
      'Led a 6-member team, managed deadlines and coordinated backend and cloud-data integration.',
      'Designed the architecture: ESP32 + GPS module → cloud server → Android/web app.',
      'Planned a driver dashboard, historical route analytics and a low-cost deployment kit for city-wide rollout.',
    ],
    tags: ['IoT (ESP32 + GPS)', 'Cloud Backend', 'REST APIs', 'Android / Web'],
  },
  {
    event: 'VITB-JHU Health-Hack 2026',
    subtitle: 'Team Murphy · VIT Bhopal × Johns Hopkins University (Whiting School of Engineering)',
    team: 'Team Murphy',
    project: 'Mental Health Accessibility Platform',
    role: 'Backend, AI Chatbot & Testing',
    description:
      'A campus-centric, stigma-free mental health platform for students, offering 24/7 AI-guided first aid, anonymous and encrypted access, private counsellor booking, and early risk triage.',
    highlights: [
      'Built the Node.js + Express backend with role-based authentication (Student/Counsellor) and secure session handling.',
      'Integrated a multilingual AI companion chatbot using locally hosted Llama 3.2 via Ollama.',
      'Designed MongoDB collections for users, appointments and therapists, and tested the end-to-end flows.',
      'Planned a sustainable model: free for students, university subscriptions, and a 0.5% platform fee on bookings.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Ollama (Llama 3.2)', 'WebRTC / Jitsi'],
  },
  {
    event: 'EPICS Project Exhibition',
    subtitle: 'VIT Bhopal University · 2026',
    badge: 'Scored highly in the university exhibition',
    team: 'Capstone (Team of 5)',
    project: 'YT-Market – A Real-Time Stock Exchange for YouTube Creators',
    role: 'Team Member (Capstone, team of 5)',
    description:
      'Creators list their channels via an IPO, and fans trade shares on them. A real order-matching engine with price-time priority and escrow-backed settlement turns demand into a market-cleared price.',
    highlights: [
      'Order book built with max-heaps and min-heaps, FIFO per price level, and lazy-cancel.',
      'Atomic transactions, escrow at placement, self-trade prevention and an immutable trade history.',
      'Valuation algorithm from YouTube Data API v3 metrics, with live updates over Socket.io.',
    ],
    tags: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'Socket.io',
      'PostgreSQL',
      'Prisma',
      'YouTube Data API v3',
    ],
  },
];
