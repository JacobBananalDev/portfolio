export interface Project {
  slug: string; // used for routing
  title: string;
  description: string; // used in featured list
  techStack: string[]; // array for flexibility
  overview: string; // long form project intro
  architecture: string; // system design explanation
  security?: string; // optional
  deployment?: string; // optional
  githubUrl?: string;
  liveUrl?: string;
  architectureDiagram?: string;
  keyDecisions?: string[];
  challenges?: string[];
}
