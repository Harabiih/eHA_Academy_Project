/**
 * ThemeContext.jsx - Theme Management Context
 * 
 * Provides theme state (light/dark mode) to all components in the app.
 * Uses React Context API for global state management without prop drilling.
 * 
 * Features:
 * - Persists theme preference to localStorage
 * - Applies theme class to body element
 * - Provides toggle function to all consumers
 */

import { createContext, useState, useEffect } from 'react';

/**
 * Create Theme Context
 * This context will be consumed by components that need theme information
 */
export const ThemeContext = createContext();

/**
 * ThemeProvider Component
 * Wraps the app and provides theme state to all child components
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to wrap
 */
export function ThemeProvider({ children }) {
  // State to track current theme ('light' or 'dark')
  const [theme, setTheme] = useState('light');

  /**
   * Effect: Load saved theme preference on mount
   * Checks localStorage for previously saved theme
   */
  useEffect(() => {
    const savedTheme = localStorage.getItem('eha_theme');
    
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      setTheme(savedTheme);
    }
  }, []); // Run once on mount

  /**
   * Effect: Apply theme to body and save to localStorage
   * Runs whenever theme state changes
   */
  useEffect(() => {
    // Remove both theme classes first
    document.body.classList.remove('light-theme', 'dark-theme');
    
    // Add the current theme class
    const themeClass = theme === 'light' ? 'light-theme' : 'dark-theme';
    document.body.classList.add(themeClass);
    
    // Persist theme preference to localStorage
    try {
      localStorage.setItem('eha_theme', theme);
    } catch (error) {
      console.error('Failed to save theme preference:', error);
    }
  }, [theme]); // Run whenever theme changes

  /**
   * Toggle between light and dark themes
   */
  const toggleTheme = () => {
    setTheme((currentTheme) => 
      currentTheme === 'light' ? 'dark' : 'light'
    );
  };

  /**
   * Provide theme state and toggle function to all children
   */
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}