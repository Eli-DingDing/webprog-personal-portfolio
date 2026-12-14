import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import styles from './Header.module.css';

const Header = () => {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <header className={styles.navbar}>
      <h2 className={styles.brand}>Elijah Adrian Dinglasan</h2>
      <nav className={styles.navLinks}>
        <Link to="/" className={styles.navLink}>Home</Link>
        <Link to="/projects" className={styles.navLink}>Projects</Link>
        <Link to="/contact" className={styles.navLink}>Contact</Link>
        <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
          {state.darkMode ? '🌅 Golden Dawn' : '🩸 Crimson'}
        </button>
      </nav>
    </header>
  );
};

export default Header;
