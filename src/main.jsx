import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { UserProgressProvider } from './context/UserProgressContext.jsx';
import { SoundProvider } from './context/SoundContext.jsx';
import '../style.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProgressProvider>
      <SoundProvider>
        <App />
      </SoundProvider>
    </UserProgressProvider>
  </StrictMode>
);
