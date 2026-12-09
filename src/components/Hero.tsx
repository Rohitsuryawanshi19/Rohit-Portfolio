import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter, ArrowRight, Download, FolderGit2 } from 'lucide-react';
import { profile, type SocialLink } from '../data/profile';

const socialIconMap: Record<SocialLink['label'], React.ElementType> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: Twitter,
  Email: Mail,
};

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = profile.roles[titleIndex];

    if (!isDeleting && displayText === currentTitle) {
      const pauseTimeout = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(pauseTimeout);
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % profile.roles.length);
      return;
    }

    const speed = isDeleting ? 45 : 90;
    const timeout = setTimeout(() => {
      setDisplayText(
        currentTitle.substring(0, isDeleting ? displayText.length - 1 : displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-700" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-2 mb-6 text-xs sm:text-sm font-medium text-purple-300 bg-purple-500/10 rounded-full border border-purple-500/30 shadow-sm shadow-purple-500/10">
              {profile.openToWork && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />}
              <span>{profile.availability}</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground mb-3">
              {profile.firstName}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                {profile.lastName}
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-semibold tracking-tight text-foreground/90 mb-2">
              {profile.headline}
            </p>

            <div className="h-10 mb-6">
              <p className="text-xl md:text-2xl font-mono text-muted-foreground">
                {displayText}
                <span className="animate-pulse">|</span>
              </p>
            </div>

            <p className="max-w-2xl text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed lg:mx-0 mx-auto">
              {profile.summary}
            </p>

            {/* Proof Chips */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 mb-8">
              {profile.highlights.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 text-xs sm:text-sm font-mono bg-foreground/5 border border-border rounded-full text-foreground/85"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-10">
              <motion.a
                href={profile.resumePath}
                download={profile.resumeDownloadName}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3.5 bg-foreground text-background rounded-full font-bold flex items-center gap-2 hover:bg-purple-500 hover:text-white transition-all"
              >
                Download Resume <Download size={18} />
              </motion.a>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('projects')}
                className="px-7 py-3.5 bg-purple-500/15 text-foreground border border-purple-500/30 rounded-full font-bold flex items-center gap-2 hover:bg-purple-500/25 transition-all"
              >
                View Projects <FolderGit2 size={18} />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="px-7 py-3.5 bg-foreground/5 text-foreground border border-border rounded-full font-bold flex items-center gap-2 hover:bg-foreground/10 transition-all"
              >
                Contact <ArrowRight size={18} />
              </motion.button>
            </div>

            <div className="flex justify-center lg:justify-start gap-6">
              {profile.socials.map((social, i) => {
                const Icon = socialIconMap[social.label];
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="p-3 rounded-full bg-foreground/5 border border-border text-muted-foreground hover:text-foreground hover:border-purple-500/50 transition-all"
                  >
                    <Icon size={24} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side - Profile Photo */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex-shrink-0 lg:-ml-24 lg:mt-12"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-full blur-2xl animate-pulse-slow" />

              <div className="relative p-[3px] rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-purple-600">
                <div className="rounded-full overflow-hidden bg-background p-[3px]">
                  <motion.img
                    src={profile.photoPath}
                    alt={profile.name}
                    className="w-72 h-72 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px] rounded-full object-cover object-top"
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
              </div>

              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-purple-500/20 rounded-full border border-purple-500/30 backdrop-blur-sm"
                animate={{ y: [0, -12, 0], x: [0, 4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute -bottom-2 -left-6 w-6 h-6 bg-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm"
                animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              />
              <motion.div
                className="absolute top-1/2 -right-8 w-4 h-4 bg-purple-400/30 rounded-full"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              />

              {profile.openToWork && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6, type: 'spring' }}
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-background/80 backdrop-blur-md border border-border rounded-full flex items-center gap-2 shadow-lg"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-medium text-foreground whitespace-nowrap">Open to Work</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-purple-500 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
