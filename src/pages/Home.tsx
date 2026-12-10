import React, { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Leadership from '../components/Leadership';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';
import LoadingScreen from '../components/LoadingScreen';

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
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <CustomCursor />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Leadership />
            <Education />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
