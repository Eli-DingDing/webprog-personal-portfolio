import React from 'react';

const ProjectCard = ({ title, course, techStack, isCompleted, repoUrl, description, onSelect }) => {
  return (
    <div className="grimoire-card">
      <div>
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.4rem', fontSize: '1.25rem' }}>
          {title}
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.9rem' }}>
          Subject: <strong style={{ color: 'var(--text-primary)' }}>{course}</strong>
        </p>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {techStack.map((tech) => (
            <span key={tech} className="tech-pill">{tech}</span>
          ))}
        </div>
      </div>

      <div>
        <div style={{ margin: '0.5rem 0 1.15rem 0' }}>
          {isCompleted ? (
            <span style={{ color: '#22c55e', fontWeight: '600', fontSize: '0.88rem' }}>
              ✓ Completed
            </span>
          ) : (
            <span style={{ color: '#ef4444', fontWeight: '600', fontSize: '0.88rem' }}>
              ⏳ In Progress
            </span>
          )}
        </div>

        <button
          className="btn-primary"
          onClick={() => onSelect({ title, course, techStack, isCompleted, repoUrl, description })}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
