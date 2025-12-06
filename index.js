/**
 * index.js - Application Entry Point
 * 
 * This is the main entry file that renders the React application.
 * It wraps the App component with ThemeProvider for global theme management.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';

// Get the root DOM element
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the application with theme provider
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);