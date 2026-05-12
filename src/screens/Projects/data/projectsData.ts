export type ProjectItem = {
  id: number;
  title: string;
  image: string;
  status: "Concluído" | "Em andamento";
  showInProjects?: boolean;
  year: number;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
};

export type ExperienceItem = {
  id: number;
  title: string;
  period: string;
  description: string;
  highlights: string[];
};

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "Acessível+",
    image: "/frame-24-1.png",
    status: "Concluído",
    year: 2024,
    showInProjects: true,
    description: "Projeto em equipe voltado à acessibilidade, utilizando IA generativa (AWS Bedrock) para análise de feedbacks. Atuei como desenvolvedor na configuração e integração do AWS Bedrock, apoiando a construção da solução baseada em cloud.",
    technologies: ["Python", "AWS Bedrock", "IA Generativa", "Streamlit"],
    githubUrl: "https://github.com/JoaoLuizDev/chatbot-ia-edn",
  },
  {
    id: 2,
    title: "Monitoramento de serviços com Uptime Kuma",
    image: "/kuma.png",
    status: "Concluído",
    year: 2025,
    showInProjects: true,
    description:
      "Implantação de solução de monitoramento em cloud utilizando AWS e Docker, com configuração de alertas em tempo real via Telegram para acompanhamento de disponibilidade de serviços.",
    technologies: ["AWS", "Docker", "Uptime Kuma", "Monitoring"],
    githubUrl: "https://github.com/JoaoLuizDev/kuma",
  },
  {
    id: 3,
    title: "Nextcloud na AWS com Docker",
    image: "/nextcloud-projeto.png",
    status: "Concluído",
    year: 2026,
    showInProjects: true,
    description:
      "Deploy de um ambiente Nextcloud self-hosted na AWS EC2 usando Docker Compose, com Nginx, MariaDB, certificados SSL automáticos via Let's Encrypt e scripts de automação (backup, criação de usuários em lote e health-check).",
    technologies: ["AWS EC2", "Docker Compose", "Nextcloud", "Nginx", "MariaDB"],
    githubUrl: "https://github.com/JoaoLuizDev/nextcloud-aws",
  },
  {
    id: 4,
    title: "Outline - Base de conhecimento",
    image: "/outline.png",
    status: "Concluído",
    year: 2026,
    showInProjects: true,
    description:
      "Implantação de uma base de conhecimento self-hosted utilizando Outline, com deploy containerizado e configuração completa da aplicação. Utilizado para centralização de documentação técnica, organização de estudos e padronização de informações.",
    technologies: ["Outline", "Docker", "Self-hosted", "Knowledge Base"],
    githubUrl: "",
  },
  {
    id: 5,
    title: "n8n - Automação de processos",
    image: "/n8n-projeto.png",
    status: "Concluído",
    year: 2026,
    showInProjects: true,
    description:
      "Implantação de ambiente self-hosted com n8n para automação de workflows e integração entre serviços. Configuração completa da instância e desenvolvimento de automações para otimizar processos e reduzir tarefas manuais.",
    technologies: ["n8n", "Docker", "Automation", "Workflows"],
    githubUrl: "",
  },
  {
    id: 6,
    title: "Tactical RMM - Gerenciamento remoto",
    image: "/tactical.png",
    status: "Concluído",
    year: 2026,
    showInProjects: true,
    description:
      "Implantação e configuração do Tactical RMM para monitoramento e gerenciamento remoto de endpoints. Configuração do servidor, execução de testes e validação de funcionalidades como monitoramento de desempenho e execução remota de comandos.",
    technologies: ["Tactical RMM", "Docker", "Monitoring", "RMM"],
    githubUrl: "",
  },
  {
    id: 7,
    title: "Zimbra - Servidor de e-mail corporativo",
    image: "/zimbra-projeto.png",
    status: "Concluído",
    year: 2026,
    showInProjects: true,
    description:
      "Implantação de servidor de e-mail corporativo com Zimbra em ambiente self-hosted. Configuração da infraestrutura, criação de contas e validação dos serviços de comunicação e colaboração, incluindo e-mail e calendário.",
    technologies: ["Zimbra", "Email Server", "Collaboration", "Self-hosted"],
    githubUrl: "https://github.com/JoaoLuizDev/zimbra-ops-lab",
  }
];

export const skillsOnlyProjects: ProjectItem[] = [
  {
    id: 101,
    title: "Formação Front-End Alura",
    image: "/formacao-frontend-alura.png",
    status: "Concluído",
    year: 2024,
    showInProjects: false,
    description:
      "Projetos e exercícios da Formação Front-End da Alura. Inclui desenvolvimentos práticos como Currículo, AluraPlay, AluraBooks e Combo+, com forte ênfase em HTML semântico, CSS avançado, Flexbox, responsividade e mobile-first.",
    technologies: ["HTML5", "CSS3", "Flexbox", "Responsividade", "Mobile-First"],
    githubUrl: "https://github.com/JoaoLuizDev/Formacao-Front-End-Alura",
  },
  {
    id: 102,
    title: "Bootcamp DevOps Atlântico Avanti",
    image: "/bootcamp-devops-atlantico.png",
    status: "Concluído",
    year: 2024,
    showInProjects: false,
    description:
      "Participação no Bootcamp DevOps da Atlântico Avanti, com foco em prática intensiva. Desenvolvi desafios hands-on envolvendo provisionamento de infraestrutura com Terraform na AWS, criação de ambientes com Vagrant, containerização com Docker e integração com GitLab.",
    technologies: ["Terraform", "Docker", "Vagrant", "GitLab", "IaC", "DevOps"],
    githubUrl: "https://github.com/JoaoLuizDev/Bootcamp-DevOps-AtlanticoAvanti",
  },
];

export const inProgressProjects: ProjectItem[] = [
  {
  },
];

export const experiencesData: ExperienceItem[] = [
  {
    id: 10,
    title: "Apoio técnico em pré-vendas",
    period: "Soluções técnicas",
    description: "Atuação junto ao time comercial na apresentação de soluções técnicas, traduzindo necessidades de negócio em propostas claras, viáveis e orientadas a resultado.",
    highlights: ["Trabalho em equipe", "Pré-vendas", "Soluções", "Comunicação técnica"],
  },
  {
    id: 11,
    title: "Geração de leads com Inteligência Artificial",
    period: "IA aplicada em negócio",
    description: "Criação e otimização de prompts para identificação de oportunidades comerciais, apoiando o time de vendas na prospecção e qualificação de leads.",
    highlights: ["IA", "Prompt Engineering", "Automação", "Prospecção"],
  },
  {
    id: 12,
    title: "Automação e melhoria de processos",
    period: "Eficiência operacional",
    description: "Desenvolvimento de scripts e automações para reduzir tarefas manuais, aumentar eficiência operacional e garantir maior confiabilidade nos processos internos.",
    highlights: ["Automação", "Linux", "Eficiência", "Processos"],
  },
  {
    id: 13,
    title: "Apresentação de soluções para leads",
    period: "Vendas",
    description: "Apresentação técnica de soluções para leads em conjunto com o time comercial, traduzindo aspectos técnicos em valor de negócio e apoiando o processo de tomada de decisão.",
    highlights: ["Comunicação", "Pré-venda", "Soluções", "Negócio"],
  },
  {
    id: 14,
    title: "Geração de conteúdo técnico para marketing",
    period: "Produção de conteúdo para redes sociais",
    description: "Criação de artigos técnicos para campanhas de marketing, traduzindo conceitos complexos em conteúdo acessível e estratégico para geração de valor e atração de leads.",
    highlights: ["Comunicação", "Marketing", "Conteúdo técnico", "Leads"],
  },
  {
    id: 15,
    title: "Criação de base de conhecimento técnica",
    period: "Experiência do usuário",
    description: "Desenvolvimento de mais de 100 artigos voltados ao usuário final, facilitando o uso de sistemas, reduzindo chamados de suporte e promovendo maior autonomia e experiência do cliente.",
    highlights: ["Documentação", "Processos", "Suporte"],
  },
  {
    id: 16,
    title: "Suporte técnico ao usuário (presencial e remoto)",
    period: "Suporte técnico",
    description: "Atendimento a usuários em ambiente presencial e remoto, atuando na resolução de problemas, suporte a sistemas e garantia da continuidade operacional das atividades.",
    highlights: ["Suporte", "Atendimento", "Sistemas", "Operações"],
  },
  {
    id: 17,
    title: "Manutenção e configuração de computadores",
    period: "Hardware e sistemas",
    description: "Manutenção preventiva e corretiva de computadores, instalação e configuração de sistemas operacionais e suporte técnico para garantir o funcionamento adequado dos equipamentos.",
    highlights: ["Hardware", "Sistemas Operacionais", "Infraestrutura", "Suporte"],
  },
];
