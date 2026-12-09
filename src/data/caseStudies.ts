import type { DiagramEdge, DiagramNode } from '../components/ui/ArchitectureDiagram';

export type CaseStudySlug = 'signsense' | 'traffiq' | 'careflow';

export interface DesignDecision {
  decision: string;
  why: string;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface CaseStudy {
  slug: CaseStudySlug;
  metaDescription: string;
  problem: string;
  approachSummary: string;
  diagram: {
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
  designDecisions: DesignDecision[];
  results: CaseStudyMetric[];
  limitations: string[];
  improvements: string[];
  videoUrl: string | null;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'signsense',
    metaDescription:
      'Case study: SignSense Studio — real-time ASL/ISL recognition using MediaPipe landmarks, 80-tree Random Forest (99.11% accuracy, 6.19 ms latency), and Windows SAPI speech.',
    problem:
      'Real-time sign language tools often break under varying hand distances, flicker during transitions between letters, or stall webcam rendering when blocking text-to-speech runs on the capture thread.',
    approachSummary:
      'SignSense Studio captures webcam frames in a dedicated worker thread, extracts 21 MediaPipe hand landmarks (plus 1,662 Holistic keypoints for 30-frame dynamic phrases), normalizes coordinates to be translation- and scale-invariant, classifies 28 signs with a Random Forest, stabilizes output using a 5-frame majority vote and dwell timers, and speaks asynchronously over Windows SAPI or Web Speech API.',
    diagram: {
      nodes: [
        { id: 'landmarks', label: 'MediaPipe Landmarks', sublabel: '21 hand pts (640x480)' },
        { id: 'features', label: 'Feature Vector', sublabel: '42-D normalized XY' },
        { id: 'rf', label: 'Random Forest', sublabel: '80 trees · 28 classes' },
        { id: 'builder', label: 'Sentence Builder', sublabel: '5-frame vote + dwell' },
        { id: 'speech', label: 'Speech Output', sublabel: 'Windows SAPI / Web TTS' },
      ],
      edges: [
        { from: 'landmarks', to: 'features' },
        { from: 'features', to: 'rf' },
        { from: 'rf', to: 'builder' },
        { from: 'builder', to: 'speech', label: '0.30s' },
      ],
    },
    designDecisions: [
      {
        decision: 'Scale- and translation-invariant normalization (42-D vector)',
        why: 'Raw pixel coordinates fail when a signer moves across the frame or changes distance from the camera; dividing by bounding span keeps features consistent across hand sizes.',
      },
      {
        decision: 'Single-pass predict_proba() Random Forest with n_jobs=1',
        why: 'Avoids running predict() and predict_proba() separately and skips multi-thread spawn overhead per frame, keeping mean inference at 6.19 ms.',
      },
      {
        decision: '5-frame majority vote with 0.30 s speak and 0.75 s commit dwell timers',
        why: 'Eliminates transient transition-frame flicker before appending characters to the sentence buffer or triggering audio.',
      },
      {
        decision: 'Dedicated background SpeechManager thread using Windows SAPI.SpVoice',
        why: 'Uses SVSFlagsAsync | SVSFPurgeBeforeSpeak in a daemon worker so audio output never blocks webcam capture or Flask MJPEG/REST streams.',
      },
    ],
    results: [
      { label: 'Held-Out Accuracy', value: '99.11%', detail: '13,315-sample stratified test split' },
      { label: 'Macro F1-Score', value: '0.9900', detail: '28 classes (A–Z, del, space)' },
      { label: 'Mean Latency', value: '6.19 ms', detail: 'Single-sample Random Forest inference' },
      { label: 'Dataset Size', value: '66,571', detail: 'Merged across 3 datasets (53,256 train)' },
    ],
    limitations: [
      'The 28-class Random Forest covers fingerspelling (A–Z, del, space), while the 30-frame Holistic LSTM phrase mode currently covers 3 dynamic phrases (HELLO, THANK YOU, I LOVE YOU).',
      'Server-side Windows SAPI TTS requires a Windows host for COM audio dispatch (non-Windows clients fall back to Browser Web Speech API).',
    ],
    improvements: [
      'Expand the Holistic LSTM training set to support a larger multi-word dynamic phrase vocabulary.',
      'Export the landmark classifier to ONNX / WebAssembly for zero-backend browser inference.',
    ],
    // TODO(rohit): add YouTube or Google Drive embed URL when demo video is recorded
    videoUrl: null,
  },
  {
    slug: 'traffiq',
    metaDescription:
      'Case study: TraffIQ — YOLOv8 + ByteTrack adaptive 4-lane traffic signal controller with FastAPI, PostgreSQL, emergency preemption, and violation analytics.',
    problem:
      'Fixed-timer traffic signals waste green phases on empty lanes while congested lanes back up, and lack automated vehicle-class weighting, emergency preemption, or violation tracking.',
    approachSummary:
      'TraffIQ processes live or uploaded video feeds through YOLOv8 and ByteTrack into quadrant-based lane counts weighted by vehicle class, feeds those densities into a cyclic fairness-preserving signal controller (8–60 s adaptive green with clearance intervals and emergency interrupts), and exposes telemetry, GIS junction views, and challan workflows via FastAPI, PostgreSQL, and React.',
    diagram: {
      nodes: [
        { id: 'yolo', label: 'YOLOv8 Detection', sublabel: 'Multi-class vehicles' },
        { id: 'track', label: 'ByteTrack', sublabel: 'Persistent IDs' },
        { id: 'lanes', label: 'Per-Lane Counts', sublabel: '4 lanes · Bus/Truck 2.5x' },
        { id: 'ctrl', label: 'Adaptive Controller', sublabel: '8–60s green · Preemption' },
        { id: 'dash', label: 'FastAPI + React', sublabel: 'PostgreSQL · Violations' },
      ],
      edges: [
        { from: 'yolo', to: 'track' },
        { from: 'track', to: 'lanes' },
        { from: 'lanes', to: 'ctrl' },
        { from: 'ctrl', to: 'dash' },
      ],
    },
    designDecisions: [
      {
        decision: 'YOLOv8 + ByteTrack with vehicle-class weighting (Bus/Truck 2.5x, Car 1.0x, Bike 0.5x)',
        why: 'Prevents duplicate vehicle counting across frames and reflects real road-space occupancy when computing lane congestion.',
      },
      {
        decision: 'Cyclic round-robin lane order (L1 -> L2 -> L3 -> L4) bounded between 8 s and 60 s',
        why: 'Compresses light lanes down to an 8 s floor and extends heavy queues up to 60 s while guaranteeing no lane ever starves.',
      },
      {
        decision: 'Safety clearance phases (3 s yellow + 2 s all-red) plus emergency-vehicle preemption',
        why: 'Ensures vehicles clear the junction safely between phases while letting emergency corridors override the next green phase.',
      },
      {
        decision: 'FastAPI backend with PostgreSQL and WebSocket live telemetry',
        why: 'Provides typed REST APIs, automated violation-to-challan workflows, and sub-second dashboard updates in React.',
      },
    ],
    results: [
      { label: 'Adaptive Green Window', value: '8–60 s', detail: 'Dynamic split across 4 lanes' },
      { label: 'Safety Clearance', value: '3 s + 2 s', detail: 'Yellow + all-red transition' },
      { label: 'Heavy Vehicle Weight', value: '2.5x', detail: 'Bus & Truck priority weighting' },
      { label: 'Automated Suite', value: '14 tests', detail: 'Pytest controller, API & E2E checks' },
    ],
    limitations: [
      'Quadrant-based lane mapping assumes fixed camera angles per intersection feed.',
      'Emergency interrupt state is tracked in-memory per FastAPI process, limiting horizontal multi-worker scaling without shared state.',
    ],
    improvements: [
      'Move emergency interrupt and signal state locks into Redis for multi-instance deployment.',
      'Add interactive polygon calibration per camera stream in the React control room.',
    ],
    // TODO(rohit): add TraffIQ demo recording embed URL when available
    videoUrl: null,
  },
  {
    slug: 'careflow',
    metaDescription:
      'Case study: CareFlow — 5-portal healthcare appointment, consent-gated Health Vault, and live Socket.IO queue platform validated by 99 unit/integration tests and 12-step Playwright E2E.',
    problem:
      'Clinic scheduling systems frequently suffer from booking race conditions, fragmented follow-up tasks, and all-or-nothing document sharing without patient-controlled consent or audit trails.',
    approachSummary:
      'CareFlow separates workflows across 5 role-based portals backed by an Express + MongoDB (23 Mongoose models) API and Socket.IO live queues, enforcing 5-minute slot holds during booking, scoped revocable consent for health records, and full regression verification across Jest, Vitest, and Playwright.',
    diagram: {
      nodes: [
        { id: 'portals', label: '5 Role Portals', sublabel: 'Patient · Doctor · Staff · Admin · Public' },
        { id: 'api', label: 'Express API + RBAC', sublabel: 'JWT rotation · 5-min hold' },
        { id: 'realtime', label: 'Socket.IO Queues', sublabel: 'Live clinic check-ins' },
        { id: 'db', label: 'MongoDB (23 Models)', sublabel: 'Consent + Audit logs' },
      ],
      edges: [
        { from: 'portals', to: 'api', label: 'RBAC + JWT' },
        { from: 'api', to: 'realtime', label: '5-min hold' },
        { from: 'realtime', to: 'db', label: 'audit logs' },
      ],
    },
    designDecisions: [
      {
        decision: 'Time-limited 5-minute slot holds validated server-side before appointment commit',
        why: 'Prevents two patients from booking the same doctor slot concurrently while completing pre-visit intake.',
      },
      {
        decision: 'Private Health Vault with scoped, revocable consent grants and short-lived signed URLs',
        why: 'Keeps medical documents private by default, restricts access by scope and expiry, and logs every access in append-only audit trails.',
      },
      {
        decision: 'Strict RBAC and JWT refresh-token rotation across 5 portals and 23 Mongoose models',
        why: 'Cleanly isolates Patient, Doctor, Receptionist, Admin, and Public capabilities across 16 API route modules.',
      },
      {
        decision: '75 backend (Jest) + 24 frontend (Vitest) tests plus 12-step Playwright E2E flow',
        why: 'Verifies slot holds, consent revocation, and end-to-end clinical workflows before each deployment.',
      },
    ],
    results: [
      { label: 'Role-Based Portals', value: '5 portals', detail: 'Patient, Doctor, Reception, Admin, Public' },
      { label: 'Domain Schema', value: '23 models', detail: 'Across 16 Express API route modules' },
      { label: 'Slot Protection', value: '5 min', detail: 'Atomic intake hold window' },
      { label: 'Test Coverage', value: '75 + 24 + E2E', detail: 'Jest + Vitest + 12-step Playwright flow' },
    ],
    limitations: [
      'Implements application-level consent, signed URLs, and audit logging, and does not claim formal HIPAA, HL7 FHIR IG, or ABDM M1–M3 compliance certification.',
      'Includes seeded synthetic demo profiles for recruiter/reviewer walkthroughs.',
    ],
    improvements: [
      'Complete strict HL7 FHIR R4 schema validation for exported clinical bundles.',
      'Add tenant-isolated KMS envelope encryption for uploaded patient documents.',
    ],
    // TODO(rohit): add YouTube or Google Drive embed URL when demo video is recorded
    videoUrl: null,
  },
];

export const caseStudiesBySlug: Record<string, CaseStudy> = Object.fromEntries(
  caseStudies.map((cs) => [cs.slug, cs])
);
