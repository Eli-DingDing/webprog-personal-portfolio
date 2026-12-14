import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import LegacyBadge from './components/LegacyBadge';
import Modal from './components/Modal';
import Home from './pages/Home';
import Projects from './pages/Projects';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./components/ContactForm'));

const PortfolioContent = () => {
  const { state } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  const projects = [
    {
      id: 1,
      title: "Black Clover Digital Archive",
      course: "WEBPROG",
      techStack: ["HTML", "CSS", "JavaScript"],
      isCompleted: true,
      repoUrl: "https://github.com/EliDing",
      description: "An interactive fan archive featuring Magic Knight squad rosters, character stat modals, story arc timelines, and a live keyword search engine."
    },
    {
      id: 2,
      title: "USERDES Prototype Rebuild in ReactJS",
      course: "WEBPROG",
      techStack: ["React", "Vite", "Tailwind CSS"],
      isCompleted: true,
      repoUrl: "https://github.com/EliDing",
      description: "Transformed a static USERDES UI prototype into a modular, component-based React web application using Tailwind CSS, props, dynamic lists, and state hooks."
    },
    {
      id: 3,
      title: "Personal Developer Portfolio",
      course: "MOBPROG",
      techStack: ["React", "React Router", "Sass", "CSS Modules"],
      isCompleted: true,
      repoUrl: "https://github.com/EliDing/MOBPROG-IT252-react-w3schools",
      description: "A multi-page responsive portfolio featuring React Router navigation, Light/Dark gradient themes, React Portals, Higher-Order Components, and a custom Black Clover design."
    }
  ];

  useEffect(() => {
    document.title = state.darkMode
      ? "Elijah Dinglasan | Grimoire (Dark)"
      : "Elijah Dinglasan | Grimoire (Light)";
  }, [state.darkMode]);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => (filter === 'ALL' ? true : p.isCompleted));
  }, [filter]);

  const completedCount = useMemo(() => {
    return projects.filter(p => p.isCompleted).length;
  }, []);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div className="app-wrapper" data-theme={state.darkMode ? 'dark' : 'light'}>
      <LegacyBadge />
      <Header />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/projects"
            element={
              <Projects
                allCount={projects.length}
                completedCount={completedCount}
                filter={filter}
                filteredProjects={filteredProjects}
                handleFilterChange={handleFilterChange}
                isPending={isPending}
                handleSelectProject={handleSelectProject}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={<div style={{ textAlign: 'center', padding: '2rem' }}>Loading Contact Form...</div>}>
                <ContactForm />
              </Suspense>
            }
          />
        </Routes>
      </main>

      <footer style={{
        textAlign: 'center',
        padding: '1.75rem 1rem',
        borderTop: '1px solid var(--border-color)',
        background: 'var(--surface-bg)',
        color: 'var(--text-secondary)',
        fontSize: '0.88rem'
      }}>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          <Link to="/" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Home</Link>
          <Link to="/projects" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Projects</Link>
          <Link to="/contact" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Contact</Link>
          <a href="https://github.com/EliDing" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-glow)', textDecoration: 'none' }}>
            GitHub ↗
          </a>
          <a href="https://www.linkedin.com/in/elijah-adrian-dinglasan-a16434378/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-glow)', textDecoration: 'none' }}>
            LinkedIn ↗
          </a>
        </div>
        <p>© 2026 Elijah Adrian Dinglasan • Asia Pacific College</p>
      </footer>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router basename="/webprog-personal-portfolio">
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
