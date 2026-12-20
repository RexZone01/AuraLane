import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/theme.css';
import '../styles/animations.css';
import { SettingsWindow } from '../windows/SettingsWindow.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SettingsWindow />
  </React.StrictMode>
);
