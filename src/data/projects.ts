export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

// TODO(rohit): populate projects in Stage 4
export const projects: Project[] = [];
