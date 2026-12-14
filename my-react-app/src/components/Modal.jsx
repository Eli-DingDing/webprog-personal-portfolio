import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, project }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return ReactDOM.createPortal(
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1rem',
        zIndex: 1000
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--hero-gradient)',
          color: 'var(--text-primary)',
          border: '1.5px solid var(--accent-main)',
          boxShadow: '0 12px 35px rgba(0, 0, 0, 0.6)',
          padding: '2rem',
          borderRadius: '10px',
          maxWidth: '480px',
          width: '100%'
        }}
      >
        <h2 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '12px', fontSize: '1.4rem' }}>
          {project.title}
        </h2>
        <p style={{ color: 'var(--accent-glow)', fontSize: '0.84rem', fontWeight: '700', marginBottom: '12px', letterSpacing: '1px' }}>
          {project.course} • {project.techStack.join(' • ')}
        </p>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '0.96rem', marginBottom: '1.5rem' }}>
          {project.description}
        </p>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-link btn-primary"
          >
            View on GitHub ↗
          </a>
          <button type="button" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
};

export default Modal;
