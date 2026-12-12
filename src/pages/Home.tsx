import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CustomCursor from '../components/CustomCursor';
import LoadingScreen from '../components/LoadingScreen';

const About = lazy(() => import('../components/About'));
const Skills = lazy(() => import('../components/Skills'));
const Projects = lazy(() => import('../components/Projects'));
const Experience = lazy(() => import('../components/Experience'));
const Leadership = lazy(() => import('../components/Leadership'));
const Education = lazy(() => import('../components/Education'));
const Certifications = lazy(() => import('../components/Certifications'));
const Contact = lazy(() => import('../components/Contact'));
const Footer = lazy(() => import('../components/Footer'));

const LOADING_SEEN_KEY = 'rohit_portfolio_intro_seen';

function shouldShowIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem(LOADING_SEEN_KEY) !== '1';
  } catch {
    return false;
  }
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(shouldShowIntro);
  const { hash } = useLocation();

  useEffect(() => {
    if (isLoading || !hash) return;
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isLoading, hash]);

  const handleLoadingComplete = useCallback(() => {
    try {
      sessionStorage.setItem(LOADING_SEEN_KEY, '1');
    } catch {
      // ignore storage errors in restricted contexts
    }
    setIsLoading(false);
  }, []);

  return (
    <div className="bg-background text-foreground selection:bg-purple-500/30">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-foreground focus:text-background focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>

      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <CustomCursor />
          <header>
            <Navbar />
          </header>
          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            <Hero />
            <Suspense fallback={<div className="min-h-[400px]" aria-hidden="true" />}>
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Leadership />
              <Education />
              <Certifications />
              <Contact />
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </>
      )}
    </div>
  );
}
