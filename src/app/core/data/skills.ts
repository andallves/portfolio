import { Skill, SkillGroup } from '@core/models/skill';

const skill = (
  name: string,
  icon: string,
  description: string,
  daily = false
): Skill => ({
  name,
  icon: `assets/icons/technologies/${icon}.png`,
  daily,
  description,
});

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    description: 'Interfaces componentizadas, responsivas e acessíveis.',
    skills: [
      skill(
        'Angular',
        'angular',
        'Framework principal do meu front: componentes standalone, signals e RxJS.',
        true
      ),
      skill(
        'TypeScript',
        'typescript',
        'Tipagem estática em todo o código, do front ao back.',
        true
      ),
      skill(
        'JavaScript',
        'javascript',
        'A base da web, usada quando o projeto pede algo mais leve.',
        true
      ),
      skill(
        'HTML5',
        'html',
        'Marcação semântica e acessível como ponto de partida.',
        true
      ),
      skill(
        'CSS3',
        'css',
        'Layouts com grid, flexbox e animações fluidas.',
        true
      ),
      skill(
        'Sass',
        'sass',
        'Estilos organizados com variáveis, mixins e BEM.',
        true
      ),
      skill('React', 'react', 'Interfaces com hooks e componentes funcionais.'),
      skill(
        'Tailwind CSS',
        'tailwind',
        'Estilização utilitária para prototipar rápido.'
      ),
      skill(
        'Bootstrap',
        'bootstrap',
        'Grid e componentes prontos para entregar telas com agilidade.'
      ),
    ],
  },
  {
    title: 'Backend',
    description: 'APIs REST com regras de negócio bem separadas.',
    skills: [
      skill(
        'C#',
        'csharp',
        'Linguagem do meu backend: orientada a objetos e fortemente tipada.',
        true
      ),
      skill(
        '.NET',
        'dotnet',
        'APIs REST com ASP.NET Core, Entity Framework e injeção de dependência.',
        true
      ),
      skill(
        'Node.js',
        'node',
        'Runtime JavaScript para scripts, ferramentas e APIs.'
      ),
      skill(
        'NestJS',
        'nest',
        'APIs Node estruturadas em módulos, no estilo do Angular.'
      ),
      skill(
        'RabbitMQ',
        'rabbitmq',
        'Mensageria para comunicação assíncrona entre serviços.'
      ),
    ],
  },
  {
    title: 'Dados',
    description: 'Modelagem e consultas em bancos relacionais.',
    skills: [
      skill(
        'SQL Server',
        'sql_server',
        'Banco relacional do dia a dia: consultas, procedures e índices.',
        true
      ),
      skill(
        'PostgreSQL',
        'postgres',
        'Banco relacional robusto e open source.',
        true
      ),
      skill('MySQL', 'mysql', 'Banco relacional usado em projetos web.'),
      skill(
        'JSON',
        'json',
        'Formato padrão de troca de dados entre front e back.'
      ),
    ],
  },
  {
    title: 'Ferramentas e cloud',
    description: 'Versionamento, testes, containers e deploy.',
    skills: [
      skill(
        'Git',
        'git',
        'Versionamento com branches, rebase e commits semânticos.',
        true
      ),
      skill(
        'GitHub',
        'github',
        'Repositórios, pull requests, code review e Actions.',
        true
      ),
      skill(
        'GitLab',
        'gitlab',
        'Repositórios e pipelines de CI/CD no trabalho.',
        true
      ),
      skill('Docker', 'docker', 'Containers para ambientes reproduzíveis.'),
      skill('AWS', 'aws', 'Hospedagem e serviços em nuvem.'),
      skill('Jest', 'jest', 'Testes unitários rápidos e confiáveis.'),
    ],
  },
];
