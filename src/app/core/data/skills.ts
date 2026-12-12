import { Skill, SkillGroup } from '@core/models/skill';

const skill = (name: string, icon: string, daily = false): Skill => ({
  name,
  icon: `assets/icons/technologies/${icon}.png`,
  daily,
});

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    description: 'Interfaces componentizadas, responsivas e acessíveis.',
    skills: [
      skill('Angular', 'angular', true),
      skill('TypeScript', 'typescript', true),
      skill('JavaScript', 'javascript', true),
      skill('HTML5', 'html', true),
      skill('CSS3', 'css', true),
      skill('Sass', 'sass', true),
      skill('React', 'react'),
      skill('Tailwind CSS', 'tailwind'),
      skill('Bootstrap', 'bootstrap'),
    ],
  },
  {
    title: 'Backend',
    description: 'APIs REST com regras de negócio bem separadas.',
    skills: [
      skill('C#', 'csharp', true),
      skill('.NET', 'dotnet', true),
      skill('Node.js', 'node'),
      skill('NestJS', 'nest'),
      skill('RabbitMQ', 'rabbitmq'),
    ],
  },
  {
    title: 'Dados',
    description: 'Modelagem e consultas em bancos relacionais.',
    skills: [
      skill('SQL Server', 'sql_server', true),
      skill('PostgreSQL', 'postgres', true),
      skill('MySQL', 'mysql'),
      skill('JSON', 'json'),
    ],
  },
  {
    title: 'Ferramentas e cloud',
    description: 'Versionamento, testes, containers e deploy.',
    skills: [
      skill('Git', 'git', true),
      skill('GitHub', 'github', true),
      skill('GitLab', 'gitlab', true),
      skill('Docker', 'docker'),
      skill('AWS', 'aws'),
      skill('Jest', 'jest'),
      skill('Azure DevOps', 'azure_devops'),
    ],
  },
];
