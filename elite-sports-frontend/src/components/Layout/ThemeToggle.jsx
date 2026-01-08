import React, { useState, useEffect } from 'react';
import '../../styles/components.css';

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Vérifier la préférence système ou le localStorage
    const savedTheme = localStorage.getItem('elite-sports-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      enableDarkMode();
    }
  }, []);

  const enableDarkMode = () => {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('elite-sports-theme', 'dark');
  };

  const disableDarkMode = () => {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('elite-sports-theme', 'light');
  };

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    
    if (newTheme) {
      enableDarkMode();
    } else {
      disableDarkMode();
    }
  };

  return (
    <button 
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDarkMode ? "Passer en mode clair" : "Passer en mode sombre"}
      title={isDarkMode ? "Mode clair" : "Mode sombre"}
    >
      {isDarkMode ? '☀️' : '🌙'}
    </button>
  );
};

export default ThemeToggle;