<div align="center">

# Joao Luiz Tech Portfolio

Portfólio pessoal focado em Cloud Computing, DevOps, FinOps, automação e soluções open source.

[![Deploy](https://img.shields.io/badge/deploy-live-00b894?style=for-the-badge&logo=vercel&logoColor=white)](https://joaoluiztech.com.br)
[![Status](https://img.shields.io/badge/status-active-16a34a?style=for-the-badge)](#)
[![License](https://img.shields.io/badge/license-MIT-0f172a?style=for-the-badge)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=0f172a)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

<br />

![Preview do portfolio](public/preview.png)

<br />

<a href="https://joaoluiztech.com.br" target="_blank">
  <img src="https://img.shields.io/badge/Acessar%20site%20ao%20vivo-0f172a?style=for-the-badge&logo=google-chrome&logoColor=00e5ff&labelColor=111827" alt="Acessar site ao vivo" />
</a>

</div>

---

## Sobre o Projeto

Este repositório contém o portfólio profissional de **João Luiz**, desenvolvido para apresentar trajetória, projetos, certificações, cursos e competências técnicas em tecnologia. O site foi construído com foco em uma experiência visual moderna, responsiva e objetiva, priorizando clareza para recrutadores, engenheiros e empresas que buscam entender rapidamente o perfil técnico do profissional.

O projeto reforça uma marca pessoal voltada para **Cloud Computing, DevOps, FinOps, Inteligência Artificial, automação e infraestrutura moderna**. A proposta é reunir evidências práticas de aprendizado e aplicação técnica, com destaque para laboratórios e entregas envolvendo AWS, Docker, observabilidade, self-hosting, automações e soluções open source.

No site, o visitante encontra uma visão consolidada de experiência profissional, formação acadêmica, certificações, cursos concluídos, tecnologias utilizadas e projetos práticos como Nextcloud na AWS, Uptime Kuma, n8n, Zimbra, Tactical RMM e Outline.

---

## Tech Stack

### Frontend

![HTML5](https://img.shields.io/badge/HTML5-e34f26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?style=for-the-badge&logo=css3&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=0f172a)
![Vite](https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)

### UI, Rotas e Experiência

![React Router](https://img.shields.io/badge/React_Router-6-ca4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_Icons-0f172a?style=for-the-badge&logo=lucide&logoColor=white)
![FormSubmit](https://img.shields.io/badge/FormSubmit-contact_forms-00a67e?style=for-the-badge)

### Cloud, DevOps e Ferramentas Destacadas

![AWS](https://img.shields.io/badge/AWS-ff9900?style=for-the-badge&logo=amazonaws&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ed?style=for-the-badge&logo=docker&logoColor=white)
![Terraform](https://img.shields.io/badge/Terraform-7b42bc?style=for-the-badge&logo=terraform&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-fcc624?style=for-the-badge&logo=linux&logoColor=0f172a)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![GitLab](https://img.shields.io/badge/GitLab-fc6d26?style=for-the-badge&logo=gitlab&logoColor=white)

### Hospedagem

![Vercel](https://img.shields.io/badge/Vercel-recommended-000000?style=for-the-badge&logo=vercel&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-compatible-222222?style=for-the-badge&logo=githubpages&logoColor=white)

---

## Features

- [x] Página inicial com posicionamento profissional em Cloud, DevOps, FinOps e IA
- [x] Seção "Sobre mim" com trajetória, objetivos e experiência em tecnologia
- [x] Listagem de projetos Cloud/DevOps e soluções open source
- [x] Cards de certificações e cursos
- [x] Página de habilidades com relação entre skills e trabalhos desenvolvidos
- [x] Tema escuro com identidade visual técnica
- [x] Layout responsivo para desktop e mobile
- [x] Navegação com React Router
- [x] Suporte multilíngue PT/EN
- [x] Formulário de contato integrado ao FormSubmit
- [x] Links sociais para GitHub, LinkedIn e e-mail
- [x] Screenshot/GIF oficial do site no README
- [ ] Deploy automatizado

---

## Estrutura de Pastas

```bash
.
├── public/
│   ├── cursos/                 # Imagens e certificados de cursos
│   ├── *.png, *.jpg, *.svg      # Logos, badges, imagens de projetos e assets visuais
│   └── *.pdf                    # Materiais e documentos públicos
├── src/
│   ├── components/
│   │   └── ui/                  # Componentes reutilizáveis de interface
│   ├── i18n/                    # Provider e traduções PT/EN
│   ├── lib/                     # Utilitários compartilhados
│   ├── screens/
│   │   ├── AboutMe/             # Página sobre trajetória e experiência
│   │   ├── Certifications/      # Página e dados de certificações
│   │   ├── Courses/             # Página e dados de cursos
│   │   ├── Portfolio/           # Home e seções principais do portfólio
│   │   ├── Projects/            # Página, cards e dados de projetos
│   │   └── Skills/              # Página de habilidades técnicas
│   └── index.tsx                # Entrada da aplicação React
├── index.html                   # HTML base do Vite
├── tailwind.config.js           # Configuração do Tailwind CSS
├── tailwind.css                 # Estilos globais
├── vite.config.ts               # Configuração do Vite
├── package.json                 # Scripts e dependências
└── README.md                    # Documentação do projeto
```

---

## Projetos em Destaque

| Projeto | Objetivo | Tecnologias | Repositório |
| --- | --- | --- | --- |
| **Nextcloud na AWS com Docker** | Implantar um ambiente Nextcloud self-hosted em EC2 com proxy, banco de dados, SSL e automações operacionais. | AWS EC2, Docker Compose, Nextcloud, Nginx, MariaDB | [nextcloud-aws](https://github.com/JoaoLuizDev/nextcloud-aws) |
| **Monitoramento de serviços com Uptime Kuma** | Monitorar disponibilidade de serviços em cloud com alertas em tempo real via Telegram. | AWS, Docker, Uptime Kuma, Monitoring | [kuma](https://github.com/JoaoLuizDev/kuma) |
| **Acessível+** | Aplicar IA generativa para análise de feedbacks em uma solução voltada à acessibilidade. | Python, AWS Bedrock, IA Generativa, Streamlit | [chatbot-ia-edn](https://github.com/JoaoLuizDev/chatbot-ia-edn) |
| **Zimbra Ops Lab** | Implantar e validar um servidor de e-mail corporativo self-hosted com serviços de colaboração. | Zimbra, Email Server, Collaboration, Self-hosted | [zimbra-ops-lab](https://github.com/JoaoLuizDev/zimbra-ops-lab) |
| **Outline - Base de conhecimento** | Centralizar documentação técnica, estudos e processos em uma base de conhecimento self-hosted. | Outline, Docker, Self-hosted, Knowledge Base | Em breve |
| **n8n - Automação de processos** | Criar workflows para integrar serviços, reduzir tarefas manuais e melhorar processos operacionais. | n8n, Docker, Automation, Workflows | Em breve |
| **Tactical RMM - Gerenciamento remoto** | Testar monitoramento, gestão remota e operação de endpoints em ambiente RMM. | Tactical RMM, Docker, Monitoring, RMM | Em breve |

---

## Contato e Links

<div align="center">

[![Portfolio](https://img.shields.io/badge/Portfolio-joaoluiztech.com.br-00ffee?style=for-the-badge&logo=google-chrome&logoColor=0f172a)](https://joaoluiztech.com.br)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-joaoluizbr-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/joaoluizbr)
[![GitHub](https://img.shields.io/badge/GitHub-JoaoLuizDev-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/JoaoLuizDev)
[![Email](https://img.shields.io/badge/Email-contato%40joaoluiztech.com.br-ea4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:contato@joaoluiztech.com.br)

</div>

---

<div align="center">

Desenvolvido por **João Luiz** para apresentar projetos, estudos e evolução profissional em Cloud, DevOps, FinOps e automação.

</div>
