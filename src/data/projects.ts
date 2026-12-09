export interface Project {
  slug: string;
  title: string;
  category: string;
  oneLiner: string;
  stack: string[];
  metrics: string[];
  highlights?: string[];
  githubUrl: string;
  liveUrl: string | null;
  demoFallbackLabel?: string;
  image: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: 'signsense',
    title: 'SignSense Studio',
    category: 'Computer Vision / ML',
    oneLiner:
      'Real-time Indian Sign Language & ASL gesture-to-speech workstation bridging hand-sign communication via webcam landmark inference and Windows SAPI speech synthesis.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'scikit-learn', 'Flask', 'React'],
    metrics: [
      '99.11% accuracy · 0.99 macro F1',
      '66,571 samples · 28 classes',
      '6.19 ms latency',
    ],
    highlights: [
      'Random Forest classifier on scale-invariant 21 hand landmarks',
      'Windows SAPI (SAPI.SpVoice) + Web Speech API audio output',
      '5-frame majority smoothing & dwell timer sentence builder',
    ],
    githubUrl: 'https://github.com/Rohitsuryawanshi19/SignSense-Studio',
    liveUrl: null,
    demoFallbackLabel: 'Demo video coming soon',
    image: '/projects/signsense.webp',
    featured: true,
  },
  {
    slug: 'traffiq',
    title: 'TraffIQ',
    category: 'AI Traffic Management',
    oneLiner:
      'Replaces static fixed traffic timers with real-time congestion-aware signal control across 4-lane intersections using live vehicle detection and tracking.',
    stack: ['Python', 'FastAPI', 'React', 'YOLOv8', 'ByteTrack', 'PostgreSQL'],
    metrics: [
      '4 lanes · 8–60 s adaptive green',
      '3 s yellow + 2 s all-red',
      'Bus/Truck 2.5× weight',
    ],
    highlights: [
      'Emergency-vehicle preemption',
      'Real-time analytics dashboard',
      'Violations & fine management',
    ],
    githubUrl: 'https://github.com/Rohitsuryawanshi19/TraffIQ-Intelligent_Traffic_Management_System',
    liveUrl: null,
    demoFallbackLabel: 'Demo video coming soon',
    image: '/projects/traffiq.webp',
    featured: true,
  },
  {
    slug: 'careflow',
    title: 'CareFlow — Healthcare Appointment & Follow-Up Manager',
    category: 'Full-Stack Healthcare',
    oneLiner:
      'Eliminates double-booking and fragmented follow-ups with 5-minute slot holds, consent-gated medical records, and Socket.IO live clinic queues.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Tailwind CSS', 'Jest', 'Playwright'],
    metrics: [
      '5 portals · 23 models',
      '75 + 24 tests · 12-step E2E',
      '5-min slot hold',
    ],
    highlights: [
      'RBAC, JWT refresh rotation & append-only audit logs',
      'Scoped revocable patient document consent',
      'Gemini AI & Google Calendar integration',
    ],
    githubUrl: 'https://github.com/Rohitsuryawanshi19/Healthcare-Appointment-and-Follow-UP-Manager',
    liveUrl: 'https://frontend-pied-eight-29.vercel.app',
    image: '/projects/careflow.webp',
    featured: true,
  },
  {
    slug: 'edtech-crm',
    title: 'EdTech CRM & Inquiry System',
    category: 'Full-Stack CRM',
    oneLiner:
      'Consolidates fragmented academic inquiries across 4 inbound streams into an admin-managed CRM pipeline with fast filtered search and CSV exports.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL'],
    metrics: [
      '4 inquiry streams · indexed filters',
      '24h custom JWT auth',
      'CSV export',
    ],
    highlights: [
      'Custom JWT (HS256) + bcryptjs auth',
      'Parameterized pg queries & SQL CHECK constraints',
      'Multi-column B-Tree indexes',
    ],
    githubUrl: 'https://github.com/Rohitsuryawanshi19/EdTech-CRM-Inquiry-System',
    liveUrl: 'https://edtech-crm-inquiry-system-beta.vercel.app',
    image: '/projects/edtech-crm.webp',
    featured: false,
  },
  {
    slug: 'visionvogue',
    title: 'VisionVogue',
    category: 'Full-Stack E-Commerce',
    oneLiner:
      'Solves online eyewear fit uncertainty with an interactive AI Virtual Try-On experience, dynamic catalog filtering, and prescription management.',
    stack: ['Node.js', 'Express', 'EJS', 'Bootstrap 5', 'MongoDB', 'Mongoose'],
    metrics: [
      'AI Virtual Try-On',
      'Full cart & order lifecycle',
      'Auto-fallback in-memory MongoDB',
    ],
    githubUrl: 'https://github.com/Rohitsuryawanshi19/VisionVogue-E-Commerce-Website',
    // TODO(rohit): update VisionVogue live URL (visionvoguecom.vercel.app returned 404)
    liveUrl: null,
    demoFallbackLabel: 'Live demo coming soon',
    image: '/projects/visionvogue.webp',
    featured: false,
  },
];
