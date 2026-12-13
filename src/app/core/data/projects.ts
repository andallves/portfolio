import { Project } from '@core/models/project';

const img = (file: string) => `assets/img/${file}.png`;

export const PROJECTS: Project[] = [
  {
    id: 'quality',
    title: 'QualityFlux',
    stack: 'fullstack',
    context: 'Produto',
    contextLong:
      'Projeto pessoal, em desenvolvimento como produto por assinatura',
    role: 'Desenvolvedor fullstack',
    image: 'assets/img/quality.webp',
    site: '',
    repo: '',
    privateCode: true,
    summary:
      'Sistema de gestão da qualidade (SGQ) para empresas que seguem a ISO 9001, com controle de documentos, auditorias e árvore de processos.',
    challenge:
      'Empresas certificadas ou em certificação ISO 9001 precisam manter documentos, auditorias e processos organizados e rastreáveis. A proposta é oferecer isso como software por assinatura, atendendo várias empresas na mesma plataforma.',
    did: [
      'Desenvolvo o frontend em Angular e o backend em C#, com PostgreSQL',
      'Construí o controle de documentos, as auditorias e a árvore de processos',
      'Implementei a gestão de acessos, em que cada empresa cliente administra os próprios usuários',
      'Integrei o Amazon S3 para os arquivos e o Amazon SES para o envio de e-mails',
    ],
    decisions: [
      'Arquitetura multiempresa, para atender vários clientes como SaaS',
      'Infraestrutura na AWS, com ambiente de homologação separado da produção',
      'Arquivos fora do banco, no S3, para escalar o armazenamento',
    ],
    result: '',
    tags: ['Angular', 'C#', 'PostgreSQL', 'AWS'],
    tech: [
      'Angular',
      'TypeScript',
      'C#',
      'PostgreSQL',
      'Amazon S3',
      'Amazon SES',
      'AWS',
    ],
  },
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
    id: 'bodega',
    title: 'Bodega',
    stack: 'fullstack',
    context: 'Pessoal',
    contextLong: 'Projeto pessoal, em desenvolvimento',
    role: 'Desenvolvedor fullstack',
    image: 'assets/img/bodega.webp',
    site: '',
    repo: '',
    privateCode: true,
    summary:
      'Sistema de gestão para mercadinhos e pequenos mercados, com faturamento de até R$ 500 mil por mês.',
    challenge:
      'Mercadinhos e pequenos mercados precisam de um sistema de gestão sob medida para o seu porte, sem a complexidade e o custo dos ERPs feitos para grandes redes.',
    did: [
      'Desenvolvo o frontend em Angular',
      'Desenvolvo o backend em C# com .NET',
    ],
    decisions: [
      'Escopo pensado para o porte do negócio, com faturamento de até R$ 500 mil por mês',
    ],
    result: '',
    tags: ['Angular', 'C#', '.NET'],
    tech: ['Angular', 'TypeScript', 'C#', '.NET'],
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
];

export const STACK_LABELS: Record<Project['stack'], string> = {
  fullstack: 'Fullstack',
  frontend: 'Frontend',
};
