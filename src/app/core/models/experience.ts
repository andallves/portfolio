export type TimelineKind = 'work' | 'education';

export interface Experience {
  id: string;
  kind: TimelineKind;
  period: string;
  title: string;
  place: string;
  summary: string;
  details?: string;
  highlight?: boolean;
}
