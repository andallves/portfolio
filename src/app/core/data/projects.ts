import { Project } from '@core/models/project';

const img = (file: string) => `assets/img/${file}.png`;

export const PROJECTS: Project[] = [
  {
    id: 'zenvus',
    title: 'Zenvus',
    stack: 'fullstack',
    context: 'Pessoal',
    contextLong: 'Projeto pessoal',
    role: 'Desenvolvedor fullstack',
    image: img('zenvus'),
    site: 'https://zenvus-ux-ex3maipw6q-uc.a.run.app/',
    repo: 'https://github.com/andallves/zenvus',
    summary:
      'Controle financeiro pessoal com contas, receitas, despesas, orçamentos e metas, e relatórios para decidir melhor.',
    challenge:
      'Organizar, acompanhar e planejar receitas e despesas pessoais em um só lugar, com relatórios que ajudem a tomar decisões financeiras conscientes.',
    did: [
      'Construí o backend em C# com .NET e o frontend em Angular',
      'Implementei o controle de contas, receitas, despesas, orçamentos e metas',
      'Criei relatórios detalhados para apoiar decisões financeiras',
      'Protegi o acesso com autenticação JWT',
    ],
    decisions: [
      'Clean Architecture para isolar as regras de negócio da infraestrutura',
      'CQRS com MediatR para separar operações de leitura e escrita',
      'Estrutura pensada para escalar e ser fácil de manter',
    ],
    result: '',
    tags: ['Angular', 'TypeScript', 'C#', '.NET', 'MySQL', 'MediatR'],
    tech: ['Angular', 'TypeScript', 'C#', '.NET', 'MediatR', 'MySQL', 'JWT'],
  },
  {
    id: 'sistema-de-avisos',
    title: 'Sistema de Avisos',
    stack: 'fullstack',
    context: 'IFCE',
    contextLong: 'Sistema institucional do IFCE Maracanaú, pelo NDS',
    role: 'Fullstack, em equipe',
    image: img('sistema-de-avisos'),
    site: 'https://avisos.maracanau.ifce.edu.br/avisos',
    repo: '',
    privateCode: true,
    summary:
      'Publicação e gestão dos avisos do IFCE Maracanaú, com acesso por perfil e autenticação JWT.',
    challenge:
      'O setor de Comunicação do campus precisava centralizar a divulgação de avisos internos e externos e publicar informações institucionais com mais agilidade.',
    did: [
      'Desenvolvi o frontend em Angular, HTML5, SCSS e TypeScript, com foco em usabilidade e responsividade',
      'Criei endpoints RESTful em C# com ASP.NET Core, incluindo manipulação de arquivos',
      'Implementei autenticação e autorização JWT com controle de acesso por perfil',
      'Levantei requisitos e fiz testes funcionais junto com a equipe e o setor de Comunicação',
    ],
    decisions: [
      'SOLID, Clean Architecture e CQRS para manutenção a longo prazo',
      'Entity Framework para acesso a dados',
      'Perfis de acesso para que só usuários autorizados criem ou editem avisos',
    ],
    result:
      'Menos tempo para publicar avisos e mais autonomia e agilidade para o setor de Comunicação.',
    tags: ['Angular', 'TypeScript', 'C#', 'ASP.NET Core'],
    tech: [
      'Angular',
      'TypeScript',
      'SCSS',
      'C#',
      'ASP.NET Core',
      'Entity Framework',
      'CQRS',
      'JWT',
    ],
  },
  {
    id: 'intranet-ifce',
    title: 'Intranet IFCE Maracanaú',
    stack: 'fullstack',
    context: 'IFCE',
    contextLong: 'Plataforma interna do IFCE Maracanaú, pelo NDS',
    role: 'Módulo de notificações',
    image: img('intranet'),
    site: 'https://intranet.maracanau.ifce.edu.br/login',
    repo: '',
    privateCode: true,
    summary:
      'Portal interno do campus. Desenvolvi o módulo de notificações em tempo real.',
    challenge:
      'Centralizar informações institucionais, processos administrativos e serviços para servidores e alunos numa experiência única, segura e acessível.',
    did: [
      'Desenvolvi o módulo de notificações da plataforma',
      'Alertas personalizados de acordo com as interações de cada usuário',
      'Integração com os demais módulos, como documentos, comunicados e avisos',
    ],
    decisions: [
      'SignalR para entregar notificações em tempo real',
      'API REST em ASP.NET Core sobre MySQL',
      'Módulo desacoplado para conviver com os outros módulos da intranet',
    ],
    result: '',
    tags: ['Angular', 'C#', 'SignalR', 'MySQL'],
    tech: [
      'Angular',
      'TypeScript',
      'SCSS',
      'C#',
      'ASP.NET Core',
      'SignalR',
      'MySQL',
    ],
  },
  {
    id: 'askae',
    title: 'ASKAE',
    stack: 'frontend',
    context: 'Pessoal',
    contextLong: 'Projeto pessoal, para a academia onde treinei',
    role: 'Desenvolvedor frontend',
    image: img('askae'),
    site: 'https://projeto-askae.vercel.app/',
    repo: 'https://github.com/andallves/ProjetoAskae',
    summary:
      'Landing page da academia de karatê onde treinei, refeita mobile first em HTML, CSS e JavaScript puros.',
    challenge:
      'Foi um dos meus primeiros projetos e tinha ficado sem funcionalidades nem responsividade. Voltei a ele para terminar com o que aprendi desde então.',
    did: [
      'Refiz a página com abordagem mobile first',
      'Mantive HTML, CSS, JavaScript e Bootstrap, sem framework',
      'Configurei build e deploy para publicar a página',
    ],
    decisions: [
      'JavaScript puro de propósito, para praticar a base da web',
      'Responsividade pensada desde a menor tela',
    ],
    result: '',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  },
  {
    id: 'lockerease',
    title: 'LockerEase',
    stack: 'fullstack',
    context: 'Acadêmico',
    contextLong: 'Disciplina de Programação Orientada a Objetos',
    role: 'Desenvolvedor',
    image: img('lockerease'),
    site: '',
    repo: 'https://github.com/andallves/LockerEase',
    summary:
      'Reserva e gestão de armários em Blazor. Projeto acadêmico de POO com arquitetura MVC.',
    challenge:
      'Permitir que usuários reservem armários de forma prática e que administradores acompanhem a ocupação.',
    did: [
      'Telas para visualizar, reservar e gerenciar armários',
      'Área administrativa para cadastrar armários e acompanhar reservas',
      'Relatórios de utilização',
    ],
    decisions: [
      'Padrão MVC em C# para separar responsabilidades',
      'Blazor para uma interface web interativa',
      'Encapsulamento, herança e polimorfismo aplicados ao domínio',
    ],
    result: '',
    tags: ['C#', '.NET', 'Blazor'],
    tech: ['C#', '.NET', 'Blazor'],
  },
  {
    id: 'coffee-house',
    title: 'Coffee House',
    stack: 'frontend',
    context: 'Estudo',
    contextLong: 'Projeto de estudo',
    role: 'Desenvolvedor frontend',
    image: img('coffee-house'),
    site: 'https://coffee-house-ux-c5ur.vercel.app/',
    repo: 'https://github.com/andallves/ToDo-frontend',
    summary:
      'Pedidos de uma cafeteria: catálogo, carrinho e finalização em React com estado global.',
    challenge:
      'Simular o fluxo de pedidos de uma cafeteria, como um e-commerce simplificado, com uma experiência agradável.',
    did: [
      'Catálogo de produtos, carrinho e finalização do pedido',
      'Interface responsiva e acessível',
      'Comunicação com API REST',
    ],
    decisions: [
      'React com TypeScript',
      'Easy-Peasy para o estado global entre componentes',
      'Axios para as chamadas à API',
    ],
    result: '',
    tags: ['React', 'TypeScript', 'Easy-Peasy', 'Axios'],
    tech: [
      'React',
      'TypeScript',
      'Easy-Peasy',
      'Axios',
      'Bootstrap',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'cubos-movie',
    title: 'Cubos Movie',
    stack: 'frontend',
    context: 'Desafio técnico',
    contextLong: 'Desafio técnico de frontend',
    role: 'Desenvolvedor frontend',
    image: img('cubos-movie'),
    site: 'https://cubos-movie-ux.vercel.app/',
    repo: 'https://github.com/andallves/cubos-movie-ux',
    summary:
      'Busca e detalhes de filmes a partir de uma API externa, em React e TypeScript.',
    challenge:
      'Criar uma página de filmes interativa e responsiva consumindo dados reais de uma API externa.',
    did: [
      'Listagem de filmes populares e busca por título',
      'Página de detalhes com sinopse, elenco e avaliações',
      'Layout responsivo para qualquer dispositivo',
    ],
    decisions: [
      'Integração com API externa para dados em tempo real',
      'Styled Components para estilos por componente',
    ],
    result: '',
    tags: ['React', 'JavaScript', 'Styled Components', 'Axios'],
    tech: [
      'React',
      'JavaScript',
      'Styled Components',
      'Axios',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'coffee-ai',
    title: 'Coffee AI',
    stack: 'frontend',
    context: 'Freelance',
    contextLong: 'Trabalho freelance para a Coffee AI',
    role: 'Desenvolvedor frontend',
    image: img('coffee-ai'),
    site: 'https://coffee-ai-ux.vercel.app/',
    repo: '',
    summary:
      'Site em Angular para a Coffee AI, com vitrine de projetos e contato via EmailJS.',
    challenge:
      'Apresentar projetos, experiências e formas de contato de um jeito profissional e com interatividade moderna.',
    did: [
      'Site em Angular com vitrine de projetos e experiências',
      'Formulário de contato que envia mensagens direto',
      'Navegação fluida e interativa',
    ],
    decisions: [
      'EmailJS para enviar mensagens sem precisar de backend',
      'RxJS para os fluxos assíncronos',
    ],
    result: '',
    tags: ['Angular', 'TypeScript', 'SCSS', 'EmailJS'],
    tech: ['Angular', 'TypeScript', 'SCSS', 'RxJS', 'EmailJS'],
  },
  {
    id: 'superhero-registry',
    title: 'SuperHero Registry',
    stack: 'fullstack',
    context: 'Estudo',
    contextLong: 'Projeto de prática',
    role: 'Desenvolvedor fullstack',
    image: img('superhero-registry'),
    site: 'https://avisos-h.maracanau.ifce.edu.br/',
    repo: '',
    summary:
      'Cadastro de super-heróis e seus poderes em Angular 17 e .NET, com CQRS e PostgreSQL.',
    challenge:
      'Praticar arquitetura limpa num CRUD completo com entidades relacionadas.',
    did: [
      'Criar, editar e consultar heróis, superpoderes e associações',
      'Frontend em Angular 17 com Standalone Components',
      'Backend em C# com .NET',
    ],
    decisions: [
      'CQRS para separar leitura e escrita',
      'PostgreSQL para armazenamento',
      'Arquitetura limpa e padrões de projeto',
    ],
    result: '',
    tags: ['Angular', 'TypeScript', 'C#'],
    tech: ['Angular', 'TypeScript', 'C#', '.NET', 'PostgreSQL'],
  },
];

export const STACK_LABELS: Record<Project['stack'], string> = {
  fullstack: 'Fullstack',
  frontend: 'Frontend',
};
