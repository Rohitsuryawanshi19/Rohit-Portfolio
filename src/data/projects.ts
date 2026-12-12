export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export type ProjectTrack = 'AI-ML' | 'Full-Stack';

export interface Project {
  slug: string;
  title: string;
  category: string;
  track: ProjectTrack;
  oneLiner: string;
  stack: string[];
  metrics: string[];
  highlights?: string[];
  githubUrl: string;
  liveUrl: string | null;
  videoUrl?: string | null;
  demoFallbackLabel?: string;
  image: string;
  gallery?: ProjectScreenshot[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: 'signsense',
    title: 'SignSense Studio',
    category: 'Computer Vision / ML',
    track: 'AI-ML',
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
    gallery: [
      {
        src: '/projects/signsense.webp',
        caption: 'Live Workspace — Webcam MediaPipe landmarks, sentence builder & Top-5 votes',
      },
      {
        src: '/projects/signsense-2.webp',
        caption: 'Hand Sign Reference (A–Z, del, space) & ASLG-PC12 Sentence Playback',
      },
      {
        src: '/projects/signsense-3.webp',
        caption: 'Held-Out Validation Metrics — 66,571 samples, 99.1% accuracy, 6.19 ms latency',
      },
    ],
    featured: true,
  },
  {
    slug: 'traffiq',
    title: 'TraffIQ',
    category: 'AI Traffic Management',
    track: 'AI-ML',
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
    // TODO(rohit): attach TraffIQ recording / demo video URL when ready
    liveUrl: null,
    demoFallbackLabel: 'Demo video coming soon',
    image: '/projects/traffiq.webp',
    gallery: [
      {
        src: '/projects/traffiq.webp',
        caption: 'TRAFFIQ Control Node — 4-Lane Live Overview & Signal Timing Control Units',
      },
    ],
    featured: true,
  },
  {
    slug: 'careflow',
    title: 'CareFlow — Healthcare Appointment & Follow-Up Manager',
    category: 'Full-Stack Healthcare',
    track: 'Full-Stack',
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
    gallery: [
      {
        src: '/projects/careflow.webp',
        caption: 'CareFlow Landing — Specialty search, 5-minute slot hold & Health Vault',
      },
      {
        src: '/projects/careflow-2.webp',
        caption: 'Patient Health & Care Dashboard — Consultations, medications & AI Lab Report Parser',
      },
      {
        src: '/projects/careflow-3.webp',
        caption: 'Authentication Portal — Google OAuth & role-based demo access',
      },
    ],
    featured: true,
  },
  {
    slug: 'edtech-crm',
    title: 'EdTech CRM & Inquiry System',
    category: 'Full-Stack CRM',
    track: 'Full-Stack',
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
    gallery: [
      {
        src: '/projects/edtech-crm.webp',
        caption: 'K12 EdTech CRM Landing — Admissions & Inquiry Desk',
      },
      {
        src: '/projects/edtech-crm-2.webp',
        caption: 'Programs Supported — Scholarships & Inter-School Concerts',
      },
      {
        src: '/projects/edtech-crm-3.webp',
        caption: 'Programs Supported — Curriculum Admissions & School Partnerships',
      },
      {
        src: '/projects/edtech-crm-4.webp',
        caption: 'Public Inquiry Intake Form — Categorized multi-stream submission',
      },
    ],
    featured: false,
  },
  {
    slug: 'visionvogue',
    title: 'VisionVogue',
    category: 'Full-Stack E-Commerce',
    track: 'Full-Stack',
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
    gallery: [
      {
        src: '/projects/visionvogue.webp',
        caption: 'VisionVogue Storefront — Hero banner & Virtual Try-On entry',
      },
      {
        src: '/projects/visionvogue-2.webp',
        caption: 'Shop by Category & Curated Gender Collections',
      },
      {
        src: '/projects/visionvogue-3.webp',
        caption: 'VisionVogue Sanctuaries — Boutique store locator (Mumbai, Delhi, Bengaluru)',
      },
      {
        src: '/projects/visionvogue-4.webp',
        caption: 'Sunglasses Catalog — Dynamic filters & product grid',
      },
      {
        src: '/projects/visionvogue-5.webp',
        caption: 'Member Dashboard — Order history, tracking & Prescription Vault (Rx Card)',
      },
    ],
    featured: false,
  },
];
