import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/theme.css';
import '../styles/animations.css';
import { MissionControlWindow } from '../windows/MissionControlWindow.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MissionControlWindow />
  </React.StrictMode>
);
