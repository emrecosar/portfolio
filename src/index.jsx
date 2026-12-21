import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './index.css';
import App from './App';

const container = document.getElementById('root');

if (container.innerHTML.trim()) {
  ReactDOM.hydrateRoot(container, <React.StrictMode><App /></React.StrictMode>);
} else {
  ReactDOM.createRoot(container).render(<React.StrictMode><App /></React.StrictMode>);
}
