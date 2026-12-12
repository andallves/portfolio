import { Experience } from '@core/models/experience';

export const EXPERIENCES: Experience[] = [
  {
    id: 'target-sistemas',
    kind: 'work',
    period: 'mar 2026 – atual',
    title: 'Analista de Sistemas Júnior',
    place: 'Target Sistemas',
    summary:
      'Atuo na evolução e manutenção do sistema da empresa com Centura, Angular e JavaScript: análise e correção de bugs, implementação de melhorias e desenvolvimento de relatórios.',
    details:
      'No dia a dia, investigo a causa dos problemas relatados, proponho e' +
      ' implemento melhorias e resolvo demandas variadas do sistema, do' +
      ' código em Centura ou C# às telas em Angular.',
    highlight: true,
  },
  {
    id: 'viceri-seidor',
    kind: 'work',
    period: 'jul 2025 – set 2025',
    title: 'Desenvolvedor Fullstack',
    place: 'Viceri SEIDOR',
    summary:
      'Atuei em soluções corporativas com C#, .NET, Angular, Postgres e AWS: novas funcionalidades, manutenção e integração de módulos com APIs internas e serviços externos. Também construí automações em Python para o time de DevOps na Azure, reduzindo processos manuais.',
    details:
      'Colaborei com squads multidisciplinares, participei de cerimônias ágeis, refinamento técnico e revisão de código, sempre aplicando Clean Code, SOLID e arquitetura limpa. As automações melhoraram a rastreabilidade e a eficiência na entrega contínua.',
    highlight: true,
  },
  {
    id: 'coffee-ai',
    kind: 'work',
    period: 'jan 2025 – abr 2025',
    title: 'Desenvolvedor Frontend',
    place: 'Coffee AI, freelancer',
    summary:
      'Desenvolvi interfaces para produtos de automação e inteligência artificial com React, TypeScript, Styled Components e integrações via REST, criando telas intuitivas, acessíveis e orientadas à experiência do usuário.',
    details:
      'Construí componentes reutilizáveis, melhorei fluxos existentes e implementei novas funcionalidades junto ao time de produto, além de organizar o código e padronizar o visual para reduzir retrabalho.',
    highlight: true,
  },
  {
    id: 'nds-ifce',
    kind: 'work',
    period: 'ago 2023 – abr 2025',
    title: 'Desenvolvedor Fullstack',
    place: 'NDS, Núcleo de Desenvolvimento de Software do IFCE',
    summary:
      'Contribuí na criação, evolução e manutenção de sistemas usados por diferentes setores do IFCE, com Angular, C#, MySQL e arquitetura limpa, do front-end até as APIs e regras de negócio.',
    details:
      'Participei da análise de requisitos, de novas funcionalidades, correção de bugs e melhorias contínuas, propondo soluções mais escaláveis com Clean Code, SOLID, CQRS e padrões de projeto.',
  },
  {
    id: 'ifce',
    kind: 'education',
    period: 'out 2018 – atual',
    title: 'Ciência da Computação',
    place: 'Instituto Federal do Ceará (IFCE)',
    summary:
      'Atualmente sou estudante de Ciência da Computação no Instituto Federal de Educação, Ciência e Tecnologia do Ceará.',
  },
];
