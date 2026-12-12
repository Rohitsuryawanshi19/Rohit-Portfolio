import React, { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './src/pages/Home.tsx';
import NotFound from './src/pages/NotFound.tsx';
import CommandPalette from './src/components/CommandPalette.tsx';
import { ThemeProvider } from './src/context/ThemeContext.tsx';
import { useTheme } from './src/context/useTheme.ts';

const ProjectDetail = lazy(() => import('./src/pages/ProjectDetail.tsx'));
const Resume = lazy(() => import('./src/pages/Resume.tsx'));

const RouteFallback: React.FC = () => (
  <div className="min-h-screen bg-background text-muted-foreground flex items-center justify-center font-mono text-sm">
    Loading...
  </div>
);

const AppContent: React.FC = () => {
  const { theme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <div className="min-h-screen font-sans bg-background transition-colors duration-300">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <CommandPalette />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            theme={theme}
          />
        </div>
        <Analytics />
        <SpeedInsights />
      </Router>
    </MotionConfig>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
