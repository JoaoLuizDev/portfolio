export type CertificationItem = {
  id: number;
  image: string;
  name: string;
  date: string;
  link: string;
  studyLink?: string;
  skills: string[];
};

export type UpcomingCertificationItem = CertificationItem & {
  type: "hexagon" | "circle";
};

export type MainCertificationItem = CertificationItem & {
  ribbon: string;
};

export const certifications: CertificationItem[] = [
  {
    id: 1,
    image: "/public/scrum.png",
    name: "Scrum Foundation",
    date: "2025",
    link: "https://www.credly.com/earner/earned/badge/504c2276-cce1-45c5-b7d8-a84ff6c98f87",
    studyLink: "#",
    skills: ["Inteligência Artificial", "Machine Learning", "Serviços de IA na OCI", "IA Generativa", "Casos de Uso de IA"],
  },
  {
    id: 2,
    image: "/public/aws-cloud-practitioner.png",
    name: "AWS Cloud Practitioner",
    date: "2024",
    link: "https://www.credly.com/earner/earned/badge/3f146cd0-0f43-419b-b684-0c134d12ac5d",
    studyLink: "#",
    skills: ["Cloud Computing", "Serviços AWS", "Segurança", "Custos"],
  },
  {
    id: 3,
    image: "/public/az900.png",
    name: "Azure Fundamentals",
    date: "2023",
    link: "https://www.credly.com/earner/earned/badge/bfc8ea4f-435c-4c85-8424-bcfe2bf1bfd7",
    studyLink: "#",
    skills: ["Cloud Computing", "Serviços Azure", "Segurança", "Conceitos", "Governança"],
  },
  {
    id: 4,
    image: "/public/sc900.png",
    name: "Microsoft Security, Compliance, and Identity Fundamentals (SC-900)",
    date: "2025",
    link: "https://learn.microsoft.com/certifications/security-compliance-and-identity-fundamentals/",
    studyLink: "#",
    skills: ["Segurança", "Identidade e Acesso", "Compliance", "Proteção de Dados", "Governança"],
  },
  {
    id: 5,
    image: "/public/github-foundations.png",
    name: "GitHub Foundations",
    date: "2024",
    link: "https://www.credly.com/earner/earned/badge/717eb0a9-9ca2-4ebd-af01-f26f13871a50",
    studyLink: "#",
    skills: [
      "Git", "Controle de Versão", "GitHub", "Colaboração e Pull Requests", "GitHub Actions"],
  },
  {
    id: 6,
    image: "/public/finops-practitioner.png",
    name: "FinOps Certified Practitioner",
    date: "2024",
    link: "https://www.credly.com/earner/earned/badge/13c030ed-1baa-4f04-9b1e-0339361ea98e",
    studyLink: "#",
    skills: ["FinOps", "Otimização de Custos Cloud", "Governança Financeira", "Eficiência de Recursos", "Gestão de Custos em Nuvem"],
  },
  {
    id: 7,
    image: "/public/finops-engineer.png",
    name: "FinOps Certified Engineer",
    date: "2024",
    link: "https://www.credly.com/earner/earned/badge/a831aad1-7a8a-4fda-b22c-7b66f8dc577a",
    studyLink: "#",
    skills: ["FinOps", "Monitoramento de Custos Cloud", "Otimização de Recursos", "Automação de Custos", "Análise de Dados de Cloud"],
  },
  {
    id: 8,
    image: "/public/oracle-cloud-infra-foundations.png",
    name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    date: "2025",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=E3F99DE9FA06B4160379E1BFFA3A15A8E8FF1B8E9C9F7427BF529A0D8AAC7FDB",
    studyLink: "#",
    skills: ["Cloud Computing", "Serviços OCI", "Computação, Rede e Armazenamento", "Segurança em Nuvem", "Governança e Custos"],
  },
  {
    id: 9,
    image: "/public/oracle-infra-ai-foundations.png",
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    date: "2025",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=AD2DD642F65BE6C1FA98CFD8F80034C9FCC6D608D36D866AE784253EB4965F2B",
    studyLink: "#",
    skills: ["Inteligência Artificial", "Machine Learning", "Serviços de IA na OCI", "IA Generativa", "Casos de Uso de IA"],
  },
];

export const upcomingCertifications: UpcomingCertificationItem[] = [
  {
    id: 101,
    type: "hexagon",
    image: "/public/aws-saa.png",
    name: "AWS Solutions Architect Associate",
    date: "Em preparação",
    link: "https://aws.amazon.com/pt/certification/certified-solutions-architect-associate/",
    studyLink: "#",
    skills: ["Arquitetura de Soluções", "Alta Disponibilidade", "Redes (VPC)", "Armazenamento e Bancos de Dados", "Otimização de Custos"],
  },
  {
    id: 102,
    type: "hexagon",
    image: "/public/aws-ai-practitioner.png",
    name: "AWS AI Practitioner",
    date: "Em preparação",
    link: "https://aws.amazon.com/pt/certification/certified-ai-practitioner/",
    studyLink: "#",
    skills: ["Inteligência Artificial", "Machine Learning", "IA Generativa", "Serviços de IA AWS", "IA Responsável"],
  },
  {
    id: 103,
    type: "hexagon",
    image: "/public/dp900.png",
    name: "Azure Data Fundamentals (DP-900)",
    date: "Em preparação",
    link: "https://learn.microsoft.com/certifications/azure-data-fundamentals/",
    studyLink: "#",
    skills: ["Fundamentos de Dados", "Bancos de Dados Relacionais", "Bancos de Dados NoSQL", "Analytics de Dados", "Serviços de Dados Azure"],
  },
];

export const mainCertifications: MainCertificationItem[] = [
  {
    id: 201,
    ribbon: "#FF6B35",
    image: "/badge - aws cloud practitioner.png",
    name: "AWS Cloud Quest: Cloud Practitioner",
    date: "2024",
    link: "https://www.credly.com/earner/earned/badge/7f096061-86ae-42ab-8ad2-ae000a17afe0",
    skills: ["Amazon Web Services", "Cloud Computing", "AWS Cloud Practitioner", "AWS Cloud Foundations", "Cloud Platform"],
  },
  {
    id: 202,
    ribbon: "#4F46E5",
    image: "/badge - aws saa.png",
    name: "AWS Cloud Quest: Solutions Architect",
    date: "2024",
    link: "#",
    skills: ["Amazon Web Services", "Cloud Architecture", "Cloud Infrastructure", "AWS", "AWS Cloud", "AWS Cloud Computing", "Solutions Architect"],
  },
  {
    id: 203,
    ribbon: "#FCD34D",
    image: "/badge acronis.png",
    name: "Acronis Backup",
    date: "2026",
    link: "https://www.credly.com/earner/earned/badge/dc2ab7dd-02cc-4ed2-8f78-8ed346eac1a2",
    skills: ["Backup", "Recuperação de Desastres", "Sistemas de Backup", "Disaster Recovery"],
  },
  {
    id: 204,
    ribbon: "#06B6D4",
    image: "/kubecost.png",
    name: "Kubecost Practitioner",
    date: "2025",
    link: "https://www.credly.com/earner/earned/badge/973fea6a-902f-4f2b-bb92-0e782e38534b",
    skills: ["Budgeting", "Resource Allocation", "Cloud Cost Management", "Cloud Financial Planning", "Cloud Native Economics"],
  },
  {
    id: 205,
    ribbon: "#10B981",
    image: "/CCNA - Introduction to Networks.png",
    name: "CCNA: Introduction to Networks",
    date: "2022",
    link: "https://www.credly.com/earner/earned/badge/f81afc08-fb0b-44d4-b0eb-8f21253b9657",
    skills: ["Ethernet", "IP connectivity", "IP services", "IP Subnetting", "IPv4 And IPv6 Addressing", "Network Fundamentals", "Security Fundamentals", "Switching"],
  },
  {
    id: 206,
    ribbon: "#10B981",
    image: "/badge Desafio Amigo Secreto - ONE.png",
    name: "Curso Oracle Next Education",
    date: "2025",
    link: "https://www.oracle.com/br/education/oracle-next-education/",
    skills: ["Lógica de Programação", "JavaScript", "HTML", "CSS", "Git", "GitHub", "Resolução de Problemas", "Desenvolvimento Web", "Pensamento Computacional", "Boas práticas de programação"],
  },
  {
    id: 207,
    ribbon: "#F59E0B",
    image: "/hackers-do-bem-basico.png",
    name: "Hackers do Bem - Formação Básica",
    date: "2025",
    link: "https://ava.hackersdobem.org.br/badges/badge.php?hash=19eec565af74c86823b7abb35af69f0abfb464be",
    skills: ["Cibersegurança", "Proteção de Sistemas", "Análise de Vulnerabilidades", "Segurança em aplicações"],
  },
  {
    id: 208,
    ribbon: "#3B82F6",
    image: "/hackers-do-bem-nivelamento.png",
    name: "Hackers do Bem - Nivelamento",
    date: "2025",
    link: "https://ava.hackersdobem.org.br/badges/badge.php?hash=45e249577dc767a01c4a3957d8bd59f9560c52ab",
    skills: ["Fundamentos de Cibersegurança", "Segurança da Informação", "Conceitos de Vulnerabilidades", "Boas práticas de segurança"],
  },

];
