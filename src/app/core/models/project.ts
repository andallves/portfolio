export type ProjectStack = 'fullstack' | 'frontend';

export type ProjectFilter = ProjectStack | 'all';

export interface Project {
  id: string;
  title: string;
  stack: ProjectStack;
  context: string;
  contextLong: string;
  role: string;
  image: string;
  site: string;
  repo: string;
  summary: string;
  challenge: string;
  did: string[];
  decisions: string[];
  result: string;
  tags: string[];
  tech: string[];
  privateCode?: boolean;
}
