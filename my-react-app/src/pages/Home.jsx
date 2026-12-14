import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const highlights = [
    "HTML & CSS",
    "JavaScript",
    "React & Vite",
    "Tailwind CSS",
    "Sass",
    "Gaming & Music"
  ];

  return (
    <section className="hero-box">
      <p style={{
        color: 'var(--accent-glow)',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        fontSize: '0.82rem',
        marginBottom: '0.8rem',
        fontWeight: '700'
      }}>
        Developer Grimoire • BSIT 2nd Year
      </p>

      <h1 style={{ color: 'var(--text-primary)', fontSize: '2.5rem', marginBottom: '1.1rem', lineHeight: '1.25' }}>
        Surpass Your Limits
      </h1>

      <p style={{
        maxWidth: '650px',
        margin: '0 auto 1.75rem auto',
        color: 'var(--text-secondary)',
        fontSize: '1.03rem',
        lineHeight: '1.8'
      }}>
        Hi, I’m <strong style={{ color: 'var(--text-primary)' }}>Elijah Adrian Dinglasan</strong>—a 2nd Year BSIT student at Asia Pacific College who loves video games, music, and building clean, interactive web projects. I bring the focus of gaming and the rhythm of music into every interface I build.
      </p>

      <div style={{
        display: 'flex',
        gap: '8px',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: '2.2rem'
      }}>
        {highlights.map((item) => (
          <span key={item} className="tech-pill">{item}</span>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/projects" className="btn-link btn-primary">
          Explore Projects
        </Link>
        <Link to="/contact" className="btn-link">
          Contact Me
        </Link>
        <a
          href="https://github.com/EliDing"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-link"
        >
          GitHub ↗
        </a>
        <a
          href="https://www.linkedin.com/in/elijah-adrian-dinglasan-a16434378/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-link"
        >
          LinkedIn ↗
        </a>
      </div>
    </section>
  );
};

export default Home;
