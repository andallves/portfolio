export interface Skill {
  name: string;
  icon: string;
  daily: boolean;
  /** Frase curta mostrada ao passar o mouse sobre a tecnologia. */
  description: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: Skill[];
}
