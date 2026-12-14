import React, { useState, useRef, forwardRef } from 'react';
import { Link } from 'react-router-dom';

const CustomInput = forwardRef((props, ref) => (
  <input ref={ref} {...props} style={{ marginBottom: '14px' }} />
));

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'Internship',
    message: '',
    subscribe: false,
    contactMethod: 'Email'
  });
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: '580px', margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        <a
          href="https://www.linkedin.com/in/elijah-adrian-dinglasan-a16434378/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-link btn-primary"
        >
          Connect on LinkedIn ↗
        </a>
        <a
          href="https://github.com/EliDing"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-link"
        >
          Follow on GitHub ↗
        </a>
      </div>

      <form onSubmit={handleSubmit} className="grimoire-card">
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.4rem', fontSize: '1.4rem' }}>
          Connect with Me
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
          Makati / Taguig / Hybrid • Available for OJT & Collabs
        </p>

        {submitted && (
          <div style={{
            padding: '1rem',
            marginBottom: '1.25rem',
            borderRadius: '6px',
            border: '1px solid #22c55e',
            backgroundColor: 'rgba(34, 197, 94, 0.12)'
          }}>
            <p style={{ fontWeight: '600', marginBottom: '0.6rem' }}>
              ✓ Salamat, {formData.name}! Your {formData.inquiryType} message has been sent.
            </p>
            <Link to="/projects" className="btn-link" style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
              ← Back to Projects
            </Link>
          </div>
        )}

        <button
          type="button"
          onClick={() => nameInputRef.current.focus()}
          style={{ marginBottom: '14px', fontSize: '0.8rem', padding: '7px 14px', alignSelf: 'flex-start' }}
        >
          Focus Name Input
        </button>

        <CustomInput
          ref={nameInputRef}
          type="text"
          name="name"
          placeholder="Recruiter / Classmate Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label style={{ display: 'block', marginBottom: '6px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Purpose:
        </label>
        <select
          name="inquiryType"
          value={formData.inquiryType}
          onChange={handleChange}
          style={{ marginBottom: '14px' }}
        >
          <option value="Internship">OJT / Internship Opportunity</option>
          <option value="Collab">APC Hackathon / Org Collab</option>
          <option value="Freelance">Freelance Web Project</option>
        </select>

        <div style={{ margin: '10px 0 14px 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <span>Preferred Reply: </span>
          <label style={{ marginLeft: '10px', cursor: 'pointer' }}>
            <input
              type="radio"
              name="contactMethod"
              value="Email"
              checked={formData.contactMethod === 'Email'}
              onChange={handleChange}
            /> Email
          </label>
          <label style={{ marginLeft: '14px', cursor: 'pointer' }}>
            <input
              type="radio"
              name="contactMethod"
              value="LinkedIn"
              checked={formData.contactMethod === 'LinkedIn'}
              onChange={handleChange}
            /> LinkedIn
          </label>
        </div>

        <textarea
          name="message"
          rows="4"
          placeholder="Write your message here..."
          value={formData.message}
          onChange={handleChange}
          style={{ marginBottom: '14px' }}
        />

        <div style={{ marginBottom: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="checkbox"
              name="subscribe"
              checked={formData.subscribe}
              onChange={handleChange}
            />
            Send me a copy of your APC Resume (PDF)
          </label>
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
