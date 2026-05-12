import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Portfolio } from "./screens/Portfolio/Portfolio";
import { AboutMePage } from "./screens/AboutMe/AboutMePage";
import { CertificationsPage } from "./screens/Certifications/CertificationsPage";
import { ProjectsPage } from "./screens/Projects/ProjectsPage";
import { CoursesPage } from "./screens/Courses/CoursesPage";
import { SkillsPage } from "./screens/Skills/SkillsPage";
import { I18nProvider } from "./i18n/I18nProvider";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/sobre-mim" element={<AboutMePage />} />
        <Route path="/certificacoes" element={<CertificationsPage />} />
        <Route path="/cursos" element={<CoursesPage />} />
        <Route path="/habilidades" element={<SkillsPage />} />
        <Route path="/projetos" element={<ProjectsPage />} />
        <Route path="/trabalhos" element={<ProjectsPage />} />
      </Routes>
    </Router>
  );
}

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>,
);
