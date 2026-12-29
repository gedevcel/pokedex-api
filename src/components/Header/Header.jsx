import React from 'react';
import styles from './Header.module.css';
import { useContext } from 'react';
import { DarkModeContext } from '../../App';

const Header = ({ searchQuery, setSearchQuery }) => {
  // useContext hook to access DarkModeContext.
  const { isDarkMode, toggleDarkMode } = useContext(DarkModeContext);

  // Render the component.
  return (
    <header className={`${styles.navbar} ${isDarkMode ? styles.darkMode : ''}`}>
      <div className={styles.logo}>
        <svg className={styles.logoIcon} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="12" fill="#FF6961" />
          <path d="M2 14a12 12 0 0 0 24 0z" className={styles.logoFill} />
          <circle cx="14" cy="14" r="12" className={styles.logoStroke} strokeWidth="2" />
          <path d="M2 14h24" className={styles.logoStroke} strokeWidth="2" />
          <circle cx="14" cy="14" r="4" className={`${styles.logoFill} ${styles.logoStroke}`} strokeWidth="2" />
        </svg>
        <h1 className={styles.title}>Pokédex</h1>
      </div>
      <div className={styles.options}>
        <div className={styles.searchBox}>
          <label htmlFor="search" className={styles.visuallyHidden}>Search Pokémon</label>
          <input
            id="search"
            className={styles.field}
            type="search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search name or #"
          />
          <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
        </div>
        <button
          type="button"
          className={styles.iconButton}
          onClick={toggleDarkMode}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
