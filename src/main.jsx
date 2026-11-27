import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { UserProgressProvider } from './context/UserProgressContext.jsx';
import { SoundProvider } from './context/SoundContext.jsx';
import './styles/tokens.css';
import './styles/base.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <UserProgressProvider>
        <SoundProvider>
          <App />
        </SoundProvider>
      </UserProgressProvider>
    </ThemeProvider>
  </StrictMode>
);
