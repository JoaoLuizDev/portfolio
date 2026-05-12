export type CourseItem = {
  id: number;
  title: string;
  image: string;
  platform: string;
  status: "Concluído" | "Em andamento";
  period: string;
  category: string;
  workload: string;
  description: string;
  skills: string[];
  certificateUrl?: string;
};

export type AcademicEducationItem = {
  id: number;
  degree: string;
  institution: string;
  status: "Concluído" | "Em andamento";
  period: string;
  image: string;
  description: string;
};

export const academicEducationData: AcademicEducationItem[] = [
  {
    id: 1,
    degree: "Ciência da Computação",
    institution: "Universidade Anhembi Morumbi",
    status: "Concluído",
    period: "2021 - 2026",
    image: "/anhembi-morumbi-experience-day--2--removebg-preview-2.png",
    description:
      "Graduação concluída com foco em fundamentos de computação, desenvolvimento de software, algoritmos e banco de dados.",
  },
  {
    id: 2,
    degree: "Engenharia de Dados",
    institution: "UNIVESP",
    status: "Em andamento",
    period: "2025 - Atual",
    image: "/univesp.png",
    description:
      "Formação em andamento com foco em pipelines de dados, modelagem, arquitetura e práticas modernas de engenharia de dados.",
  },
];


export const completedCourses: CourseItem[] = [
  {
    id: 1,
    title: "Formação Programação - ONE",
    image: "/cursos/Formacao-ONE_Alura.png",
    platform: "Oracle Next Education (Oracle + Alura)",
    status: "Concluído",
    period: "2025",
    category: "Front-end",
    workload: "120h",
    description: "Formação voltada para fundamentos de programação e desenvolvimento de software, abordando lógica de programação, construção de aplicações, boas práticas de desenvolvimento e resolução de problemas computacionais.",
    skills: ["Programming Logic", "Problem Solving", "Algorithms", "JavaScript", "HTML", "CSS", "Software Development Fundamentals", "Computational Thinking"],
    certificateUrl: "#",
  },
  {
    id: 2,
    title: "Huawei Service Cloud (HCIA)",
    image: "/cursos/EDS-NUVEM-HUAWEI.png",
    platform: "Extreme Digital Solutions",
    status: "Concluído",
    period: "2024",
    category: "Cloud",
    workload: "80h",
    description:
      "Treinamento focado nos fundamentos da Huawei Cloud, abordando conceitos de computação em nuvem, serviços de rede, armazenamento, operação e manutenção da plataforma, além de noções de banco de dados e segurança.",
    skills: [
      "Cloud Computing",
      "Huawei Cloud",
      "Cloud Networking",
      "Cloud Storage",
      "Cloud Infrastructure",
      "Database Fundamentals",
      "Cloud Security",
    ],
    certificateUrl: "#",
  },
  {
    id: 3,
    title: "Fundamentos de NetApp",
    image: "/cursos/Fundamentos_de_Netapp_2024.png",
    platform: "Pise4 Academy",
    status: "Concluído",
    period: "2024",
    category: "Infraestrutura",
    workload: "40h",
    description:
      "Curso focado nos fundamentos das soluções de armazenamento NetApp, abordando conceitos de storage, gerenciamento de dados, infraestrutura de armazenamento e integração com ambientes de cloud computing.",
    skills: [
      "Data Storage",
      "NetApp",
      "Storage Infrastructure",
      "Data Management",
      "Cloud Storage",
      "Enterprise Storage",
      "Storage Concepts",
    ],
    certificateUrl: "#",
  },
  {
    id: 1,
    title: "Google Journey - Google Cloud Computing",
    image: "/cursos/Google_Journey-Google_cloud_computing.png",
    platform: "FAT",
    status: "Concluído",
    period: "Nov 2021 - Dez 2021",
    category: "Cloud",
    workload: "40h",
    description:
      "Curso introdutório sobre computação em nuvem, abordando conceitos fundamentais, serviços e práticas recomendadas para iniciantes na área de cloud computing.",
    skills: ["Cloud Computing", "Google Cloud", "Conceitos Básicos"],
    certificateUrl:
      "https://github.com/JoaoLuizDev/Cursos-e-Certificados/blob/main/certificados/FAT/Google%20Journey%20-%20Google%20Cloud%20Computing%20Foundations.pdf",
  },
  {
    id: 2,
    title: "Administrador Salesforce",
    image: "/cursos/salesforce.png",
    platform: "FAT",
    status: "Concluído",
    period: "Set 2022 - Out 2022",
    category: "CRM",
    workload: "80h",
    description:
      "Curso focado em administração da plataforma Salesforce, abordando configuração, personalização e gerenciamento de usuários para otimizar o uso da ferramenta em ambientes corporativos.",
    skills: ["Salesforce", "Administração", "Gerenciamento de Usuários"],
    certificateUrl:
      "https://github.com/JoaoLuizDev/Cursos-e-Certificados/blob/main/certificados/FAT/FORMA%C3%87%C3%83O%20DE%20ADMINISTRADOR%20SALESFORCE.pdf",
  },
  {
    id: 3,
    title: "Computação em nuvem - AZ-900",
    image: "/cursos/fat_az-900.png",
    platform: "FAT",
    status: "Concluído",
    period: "Nov 2022 - Dez 2022",
    category: "Cloud",
    workload: "40h",
    description:
      "Curso introdutório sobre computação em nuvem, com foco na certificação AZ-900 da Microsoft, abordando conceitos fundamentais, serviços e práticas recomendadas para iniciantes na área de cloud computing.",
    skills: ["Cloud Computing", "Microsoft Azure", "Certificação"],
    certificateUrl:
      "https://github.com/JoaoLuizDev/Cursos-e-Certificados/blob/main/certificados/FAT/AZ-900%20MICROSOFT%20AZURE%20FUNDAMENTALS.pdf",
  },
  {
    id: 4,
    title: "Formação para Arquiteto de Soluções AWS",
    image: "/cursos/aws_saa-escola_da_nuvem.png",
    platform: "Escola da Nuvem",
    status: "Concluído",
    period: "2024",
    category: "Cloud",
    workload: "120h",
    description:
      "Formação focada em arquitetura de soluções na AWS, com aulas técnicas ao vivo, desenvolvimento de habilidades comportamentais e mentoria. O curso aborda fundamentos de cloud, arquitetura escalável, boas práticas de segurança e preparação para carreira em cloud computing.",
    skills: [
      "AWS",
      "Cloud Computing",
      "Cloud Architecture",
      "Solution Architecture",
      "High Availability",
      "Cloud Security",
      "Scalability",
      "AWS Best Practices",
    ],
    certificateUrl:
      "https://github.com/JoaoLuizDev/Cursos-e-Certificados/blob/main/certificados/Escola_da_Nuvem/Certificado%2BAlunos%2BSAA%2B01%2C%2B02.pdf",
  },
  {
    id: 5,
    title: "Certificação Profissional Google Marketing digital e e-commerce",
    image: "/cursos/Coursera_Marketing_digital_e_e-commerce.png",
    platform: "Coursera",
    status: "Concluído",
    period: "2024",
    category: "Marketing",
    workload: "190h",
    description:
      "Formação complementar voltada ao desenvolvimento de habilidades técnicas e aplicação prática.",
    skills: [
      "Customer Retention",
      "Data Storytelling",
      "Digital Advertising",
      "Digital Marketing",
      "E-Commerce",
      "Email Automation",
      "Email Marketing",
      "Google Ads",
      "Google Analytics",
      "Loyalty Programs",
      "Marketing",
      "Marketing Analytics",
    ],
    certificateUrl:
      "https://www.coursera.org/account/accomplishments/specialization/WCYBD7FE59E6",
  },
  {
    id: 6,
    title: "Formação HTML e CSS",
    image: "/cursos/html-css-alura.png",
    platform: "Alura",
    status: "Concluído",
    period: "2024",
    category: "Front-end",
    workload: "48h",
    description:
      "Formação focada em desenvolvimento front-end com HTML e CSS, abordando estrutura de páginas web, organização de estilos, Flexbox, responsividade e publicação de projetos.",
    skills: [
      "HTML",
      "CSS",
      "Flexbox",
      "Responsive Design",
      "Web Development",
      "Frontend Fundamentals",
      "Layout Design",
    ],
    certificateUrl: "#",
  },
  {
    id: 7,
    title: "Certificação Profissional Google - UX Design",
    image: "/cursos/Coursera_Google_UX_Design.png",
    platform: "Coursera",
    status: "Concluído",
    period: "2024",
    category: "Design",
    workload: "200h",
    description:
      "Certificação profissional focada em design de experiência do usuário (UX), abordando pesquisa com usuários, arquitetura da informação, prototipação, design responsivo e criação de soluções centradas no usuário.",
    skills: [
      "Adobe XD",
      "Design Reviews",
      "Figma",
      "Graphic and Visual Design",
      "Ideation",
      "Information Architecture",
      "Mockups",
      "Presentations",
      "Prototyping",
      "Responsive Web Design",
      "Software Documentation",
      "Storyboarding",
    ],
    certificateUrl:
      "https://www.coursera.org/account/accomplishments/specialization/8H42ZEDWK57P",
  },
  {
    id: 8,
    title: "Certificação Profissional Google - Project Management",
    image: "/cursos/Coursera_Google_Project_Management.png",
    platform: "Coursera",
    status: "Concluído",
    period: "2024",
    category: "Gestão",
    workload: "140h",
    description:
      "Certificação profissional focada em fundamentos de gerenciamento de projetos, incluindo metodologias ágeis, planejamento, gestão de stakeholders, controle de mudanças, documentação de projetos e melhoria contínua de processos.",
    skills: [
      "Agile Methodology",
      "Agile Project Management",
      "Backlogs",
      "Budget Management",
      "Change Control",
      "Change Management",
      "Communication Planning",
      "Continuous Improvement Process",
      "Process Improvement",
      "Project Closure",
      "Project Controls",
      "Project Management",
    ],
    certificateUrl:
      "https://www.coursera.org/account/accomplishments/specialization/6BV7HBNU6Y38",
  },
  {
    id: 9,
    title: "Certificação Profissional Google - IT Support",
    image: "/cursos/Coursera_Suporte_em_TI_do_Google.png",
    platform: "Coursera",
    status: "Concluído",
    period: "2024",
    category: "Infraestrutura",
    workload: "150h",
    description:
      "Certificação focada em suporte de TI, administração de sistemas, redes, segurança e resolução de problemas técnicos em ambientes corporativos.",
    skills: [
      "IT Infrastructure",
      "Computer Hardware",
      "Operating System Administration",
      "Computer Networking",
      "Network Troubleshooting",
      "Help Desk Support",
      "Application Security",
      "Remote Access Systems",
      "Routing Protocols",
      "OSI Model",
    ],
    certificateUrl:
      "https://www.coursera.org/account/accomplishments/specialization/HFSRPNDAQLXK",
  },
  {
    id: 10,
    title: "Power BI",
    image: "/cursos/power-bi-alura.png",
    platform: "Alura",
    status: "Concluído",
    period: "2023",
    category: "Dados",
    workload: "35h",
    description:
      "Formação em análise e visualização de dados com Power BI, cobrindo modelagem, criação de dashboards interativos e comunicação de insights para tomada de decisão.",
    skills: [
      "Power BI",
      "Data Visualization",
      "Data Modeling",
      "DAX",
      "Business Intelligence",
    ],
    certificateUrl: "#",
  },
  {
    id: 11,
    title: "Bootcamp DevOps",
    image: "/cursos/Bootcamp_DevOps.png",
    platform: "DIO",
    status: "Concluído",
    period: "2023",
    category: "DevOps",
    workload: "100h",
    description:
      "Bootcamp com foco em práticas de DevOps, integração e entrega contínua, automação de processos e fundamentos de infraestrutura moderna para aplicações em nuvem.",
    skills: ["DevOps", "Automação", "Infraestrutura", "Prática"],
    certificateUrl: "#",
  },
  {
    id: 12,
    title: "Fundamentos de Segurança, Conformidade e Identidade (SC-900)",
    image: "/cursos/sc900-escola_da_nuvem.png",
    platform: "Escola da Nuvem",
    status: "Concluído",
    period: "2023",
    category: "Segurança",
    workload: "60h",
    description:
      "Curso focado nos fundamentos de segurança, conformidade e identidade na nuvem Microsoft, abordando conceitos de segurança em cloud, gerenciamento de identidades, compliance e proteção de dados, com preparação para certificação SC-900.",
    skills: [
      "Cloud Security",
      "Compliance",
      "Identity and Access Management (IAM)",
      "Microsoft Security Fundamentals",
      "Data Protection",
      "Security Concepts",
    ],
    certificateUrl:
      "https://github.com/JoaoLuizDev/Cursos-e-Certificados/blob/main/certificados/Escola_da_Nuvem/Certificado%2BSC900%2Bciclo%2B2%2B2023.pdf",
  },
  {
    id: 13,
    title: "Formação AWS Certified Cloud Practitioner",
    image: "/cursos/aws_cloud_practitioner-alura.png",
    platform: "Alura",
    status: "Concluído",
    period: "2023",
    category: "Cloud",
    workload: "70h",
    description:
      "Formação focada nos fundamentos da computação em nuvem com AWS, abordando conceitos de cloud computing, arquitetura básica, serviços principais da AWS, segurança, modelos de responsabilidade compartilhada e boas práticas para certificação Cloud Practitioner.",
    skills: [
      "Cloud Computing",
      "Amazon Web Services",
      "AWS Cloud Practitioner",
      "Arquitetura em Nuvem",
      "Modelos de Serviço (IaaS, PaaS, SaaS)",
      "Segurança em Cloud",
      "Fundamentos de Infraestrutura em Nuvem",
    ],
    certificateUrl:
      "https://github.com/JoaoLuizDev/Cursos-e-Certificados/blob/main/certificados/Alura/Forma%C3%A7%C3%A3o%20Certifica%C3%A7%C3%A3o%20AWS%20Certified%20Cloud%20Practitioner.pdf",
  },

  {
    id: 14,
    title: "Fundamentos de AWS - Escola da Nuvem",
    image: "/cursos/aws_cloud_practitioner-escola_da_nuvem.png",
    platform: "Escola da Nuvem",
    status: "Concluído",
    period: "2023",
    category: "Cloud",
    workload: "120h",
    description:
      "Curso de fundamentos em computação em nuvem com foco em AWS, realizado com aulas técnicas ao vivo, mentoria e desenvolvimento de habilidades comportamentais para atuação na área de tecnologia e cloud computing.",
    skills: [
      "Cloud Computing",
      "Amazon Web Services (AWS)",
      "Fundamentos de Cloud",
      "Infraestrutura em Nuvem",
      "Boas Práticas em Cloud",
      "Trabalho em Equipe",
      "Comunicação Profissional",
      "Resolução de Problemas",
    ],
    certificateUrl:
      "https://github.com/JoaoLuizDev/Cursos-e-Certificados/blob/main/certificados/Escola_da_Nuvem/Certificado%2BFundamentos%2BAWS%2B-%2BCiclo%2BOUT22.pdf",
  },
  {
    id: 15,
    title: "Certificação Profissional Google - Data Analytics",
    image: "/cursos/Coursera_Google_Data_Analytics.png",
    platform: "Coursera",
    status: "Concluído",
    period: "2023",
    category: "Dados",
    workload: "180h",
    description:
      "Especialização focada em fundamentos de análise de dados, incluindo coleta, limpeza, processamento e visualização de dados, além de práticas de ética e comunicação de insights por meio de data storytelling.",
    skills: [
      "Analytical Skills",
      "Data Analysis",
      "Data Cleansing",
      "Data Collection",
      "Data Ethics",
      "Data Literacy",
      "Data Presentation",
      "Data Processing",
      "Data Quality",
      "Data Storytelling",
      "Data Validation",
      "Data Visualization",
    ],
    certificateUrl:
      "https://www.coursera.org/account/accomplishments/specialization/P5KT8VYVAVWA",
  },
];

export const inProgressCourses: CourseItem[] = [
  {
    id: 7,
    title: "Técnico em Desenvolvimento de Sistemas",
    image: "/fat.png",
    platform: "Fundação FAT",
    status: "Em andamento",
    period: "2026",
    category: "Software Development",
    workload: "Curso Técnico",
    description: "Formação técnica em desenvolvimento de sistemas, abrangendo programação, banco de dados, desenvolvimento web e fundamentos de computação, com aplicação prática em projetos e resolução de problemas.",
    skills: ["Programação", "Banco de Dados", "Web", "Análise de Sistemas"],
  },
  {
    id: 8,
    title: "LuizaLabs Back-End com Python",
    image: "/luizalabs.png",
    platform: "DIO (Digital Innovation One)",
    status: "Em andamento",
    period: "2026",
    category: "Back-End",
    workload: "Bootcamp",
    description: "Bootcamp prático de desenvolvimento back-end com Python, com foco em APIs, boas práticas e construção de aplicações utilizadas em ambientes reais.",
    skills: ["Python", "APIs", "Back-End", "Clean Code"],
  },
  {
    id: 9,
    title: "Hackers do Bem",
    image: "/hackers-do-bem.png",
    platform: "Programa Hackers do Bem",
    status: "Em andamento",
    period: "2026",
    category: "Cybersecurity",
    workload: "Programa de formação",
    description:
      "Formação em segurança da informação com foco em identificação de vulnerabilidades, proteção de sistemas e boas práticas de cibersegurança.",
    skills: ["Cybersecurity", "Segurança", "Vulnerabilidades", "Boas práticas"],
  },
];
