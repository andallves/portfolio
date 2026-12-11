export interface Skill {
  name: string;
  icon: string;
  daily: boolean;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: Skill[];
}
