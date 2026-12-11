import { ArchitectureLayer } from '@core/models/architecture-layer';

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    name: 'Apresentação',
    role: 'Angular, React e TypeScript',
    marks: ['<Angular/>', '<React/>', '.ts'],
  },
  {
    name: 'Aplicação',
    role: 'CQRS, MediatR, APIs REST e JWT',
    marks: ['Command', 'Query', 'REST'],
  },
  {
    name: 'Domínio',
    role: 'C# e .NET com SOLID',
    marks: ['C#', '.NET', 'SOLID'],
  },
  {
    name: 'Infraestrutura',
    role: 'SQL Server, PostgreSQL, MySQL, Docker e AWS',
    marks: ['SQL', 'Postgres', 'Docker'],
  },
];

export const ROTATING_TECHNOLOGIES = [
  'Angular',
  'React',
  'C# e .NET',
  'SQL Server',
];
