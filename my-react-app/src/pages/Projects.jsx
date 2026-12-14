import React from 'react';
import ProjectCard from '../components/ProjectCard';
import withLogger from '../hoc/withLogger';

const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const Projects = ({ allCount, completedCount, filter, filteredProjects, handleFilterChange, isPending, handleSelectProject }) => {
  return (
    <section>
      <div style={{ textAlign: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
        <h2 style={{ color: 'var(--text-primary)', fontSize: '2rem', marginBottom: '0.5rem' }}>My Projects</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Inspect any grimoire card below to view its tech stack, status, and source links.
        </p>
      </div>

      <div style={{ marginBottom: '1.75rem', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <button
          className={filter === 'ALL' ? 'btn-primary' : ''}
          onClick={() => handleFilterChange('ALL')}
        >
          All Projects ({allCount})
        </button>
        <button
          className={filter === 'COMPLETED' ? 'btn-primary' : ''}
          onClick={() => handleFilterChange('COMPLETED')}
        >
          Completed ({completedCount})
        </button>
        {isPending && <span style={{ color: 'var(--accent-glow)', fontSize: '0.9rem' }}>Filtering...</span>}
      </div>

      <div className="project-grid">
        {filteredProjects.map((proj) => (
          <LoggedProjectCard
            key={proj.id}
            {...proj}
            onSelect={handleSelectProject}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
