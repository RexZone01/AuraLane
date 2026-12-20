import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/theme.css';
import '../styles/animations.css';
import { DockWindow } from '../windows/DockWindow.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DockWindow />
  </React.StrictMode>
);
