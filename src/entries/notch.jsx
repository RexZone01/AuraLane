import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/theme.css';
import '../styles/animations.css';
import { NotchWindow } from '../windows/NotchWindow.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <NotchWindow />
  </React.StrictMode>
);
