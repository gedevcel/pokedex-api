import Home from './components/Home/Home.jsx';
import PokemonEntry from './components/PokemonEntry/PokemonEntry.jsx';
import styles from './App.module.css';
import ScrollTopIcon from './components/Icons/ScrollTopIcon.jsx'
import { createContext, useState, useEffect } from 'react';
import { Routes, Route, useMatch } from 'react-router-dom';

// Create a context for managing dark mode state.
export const DarkModeContext = createContext({});

function App() {
  // State variables for dark mode and scroll button visibility.
  const darkModeFromStorage = localStorage.getItem('darkMode') === 'true';
  const [isDarkMode, setIsDarkMode] = useState(darkModeFromStorage);
  const [showScrollButton, setShowScrollButton] = useState(false);
  // The detail modal is open whenever the url is /pokemon/:name.
  const isPokemonShowing = Boolean(useMatch('/pokemon/:name'));

  // Effect to update local storage when dark mode state changes.
  useEffect(() => {
    localStorage.setItem('darkMode', isDarkMode);

    const metaThemeColor = document.querySelector('meta[name=theme-color]');
    metaThemeColor.content = isDarkMode ? '#161616' : '#F2F2F2';
  }, [isDarkMode]);

  // Effect to toggle scroll button visibility based on scroll position.
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Function to scroll to the top of the page.
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Function to toggle dark mode.
  const toggleDarkMode = () => {
    setIsDarkMode(prevMode => !prevMode);
  };

  // Render the component. The grid always stays mounted, so closing the modal keeps its scroll and filters.
  return (
    <DarkModeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      <div className={`${styles.container} ${isDarkMode ? styles.darkMode : styles.lightMode}`}>
        <Home />
        <Routes>
          <Route path="/" element={null} />
          <Route path="/pokemon/:name" element={<PokemonEntry />} />
          <Route path="*" element={null} />
        </Routes>
        {showScrollButton && !isPokemonShowing && (
          <button type="button" aria-label="Scroll to top" className={`${styles.scrollButton} ${styles.fadeIn}`} onClick={scrollToTop}>
            <ScrollTopIcon/>
          </button>
        )}
      </div>
    </DarkModeContext.Provider>
  )
}

export default App
