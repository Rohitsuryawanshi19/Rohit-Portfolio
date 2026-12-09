import React from 'react';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './src/pages/Home.tsx';
import ProjectDetail from './src/pages/ProjectDetail.tsx';
import NotFound from './src/pages/NotFound.tsx';
import { ThemeProvider } from './src/context/ThemeContext.tsx';
import { useTheme } from './src/context/useTheme.ts';

const AppContent: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Theme appearance={theme} radius="large" scaling="100%">
      <Router>
        <main className="min-h-screen font-sans bg-background transition-colors duration-300">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            theme={theme}
          />
        </main>
      </Router>
    </Theme>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;