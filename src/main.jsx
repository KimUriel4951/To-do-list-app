import React from 'react';
import ReactDOM from 'react-dom/client';

// Core Stylesheet Imports
import './index.css';
import './styles/main.css';
import './App.css';

import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);