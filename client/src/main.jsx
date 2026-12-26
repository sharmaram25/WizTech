import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

// Pages restore their own scroll position, at the right moment of a page transition.
window.history.scrollRestoration = 'manual';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3000,
        style: { background: '#0b0b0c', color: '#ffffff', borderRadius: '999px', padding: '0.75rem 1.25rem', fontWeight: 600 },
        success: { iconTheme: { primary: 'var(--accent)', secondary: '#0b0b0c' } },
        error: { duration: 5000, iconTheme: { primary: '#ff8a80', secondary: '#0b0b0c' } }
      }}
    />
  </React.StrictMode>
);
