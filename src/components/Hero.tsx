import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter, ArrowRight, Download, FolderGit2 } from 'lucide-react';
import { profile, type SocialLink } from '../data/profile';
import { trackEvent } from '../lib/analytics';
import { useTheme } from '../context/useTheme';
import TechText from './TechText';
import ThreeDLetterSwap from './ThreeDLetterSwap';
import GlyphLottery from './GlyphLottery';
import LuminousType from './LuminousType';

const socialIconMap: Record<SocialLink['label'], React.ElementType> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: Twitter,
  Email: Mail,
};

const Hero: React.FC = () => {
  const { theme } = useTheme();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const isDark = theme === 'dark';
  const fullName = `${profile.firstName} ${profile.lastName}`;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-background"
    >
      {/* Subtle architectural background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--foreground)/0.07)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_45%,#000_55%,transparent_100%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 dark:bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 dark:bg-blue-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-10">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full min-w-0 flex-1 text-center lg:text-left"
          >
            <div className="inline-flex max-w-full items-center gap-2 px-3.5 sm:px-4 py-1.5 mb-6 text-xs sm:text-sm font-medium text-purple-700 dark:text-purple-300 bg-purple-500/10 rounded-full border border-purple-500/25">
              {profile.openToWork && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              )}
              <GlyphLottery
                text={profile.availability}
                accentColor={isDark ? '#c084fc' : '#7e22ce'}
              />
            </div>

            <h1 className="text-foreground mb-1 sm:mb-2">
              <span className="sr-only">{fullName}</span>
              <div
                className="relative w-full h-[92px] sm:h-[120px] md:h-[132px] lg:h-[144px] lg:-ml-4 lg:w-[calc(100%+1rem)] -mt-3 -mb-1 sm:-mt-4 sm:mb-0"
                aria-hidden="true"
              >
                <TechText
                  text={fullName}
                  fontWeight={600}
                  fontSize={150}
                  color="currentColor"
                  accentColor={isDark ? '#c084fc' : '#7e22ce'}
                  gradientRange={{
                    start: profile.firstName.length + 1,
                    colors: isDark ? ['#c084fc', '#60a5fa'] : ['#7e22ce', '#2563eb'],
                  }}
                  align={isDesktop ? 'left' : 'center'}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick
                  guides={false}
                />
              </div>
            </h1>

            <div className="min-h-[2.75rem] sm:min-h-[3.25rem] mt-1 mb-6">
              <ThreeDLetterSwap
                items={profile.roles}
                intervalMs={2800}
                staggerInterval={0.025}
                flipDirection="top"
                blur
                blurAmount={4}
                className="text-2xl sm:text-3xl md:text-4xl font-mono font-medium tracking-tight text-muted-foreground"
              />
            </div>

            <LuminousType
              text={profile.summary}
              coreColor={isDark ? '#f7f7f7' : '#13131a'}
              tint={isDark ? '#B19EEF' : '#7e22ce'}
              baseOpacity={isDark ? 0.56 : 0.68}
              radiusPx={135}
              follow={0.5}
              trail={0.5}
              className="max-w-2xl font-editorial text-lg sm:text-[1.25rem] font-normal tracking-[-0.01em] text-muted-foreground mb-8 leading-relaxed lg:mx-0 mx-auto"
            />

            <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-10">
              <motion.a
                href={profile.resumePath}
                download={profile.resumeDownloadName}
                onClick={() => trackEvent('resume_download', { location: 'hero' })}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 bg-foreground text-background rounded-full font-bold flex items-center gap-2 hover:bg-purple-600 hover:text-white transition-colors"
              >
                Download Resume <Download size={18} />
              </motion.a>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('projects')}
                className="px-7 py-3.5 bg-purple-500/10 text-purple-700 dark:text-purple-200 border border-purple-500/30 rounded-full font-bold flex items-center gap-2 hover:bg-purple-500/20 transition-colors"
              >
                View Projects <FolderGit2 size={18} />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('contact')}
                className="px-7 py-3.5 bg-card text-card-foreground border border-border rounded-full font-bold flex items-center gap-2 hover:border-purple-500/50 transition-colors"
              >
                Contact <ArrowRight size={18} />
              </motion.button>
            </div>

            <div className="flex justify-center lg:justify-start gap-4">
              {profile.socials.map((social, i) => {
                const Icon = socialIconMap[social.label];
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.06 }}
                    className="p-3 rounded-full bg-card border border-border text-muted-foreground hover:text-foreground hover:border-purple-500/50 transition-colors"
                  >
                    <Icon size={22} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side - Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex-shrink-0 lg:mt-6"
          >
            <div className="relative">
              <div className="relative p-[3px] rounded-full bg-gradient-to-br from-purple-600 via-blue-600 to-purple-500 shadow-2xl shadow-purple-500/15">
                <div className="rounded-full overflow-hidden bg-background p-[3px]">
                  <picture>
                    <source
                      type="image/avif"
                      srcSet="/rohit-photo-360.avif 360w, /rohit-photo-720.avif 720w"
                      sizes="(max-width: 640px) 288px, 360px"
                    />
                    <source
                      type="image/webp"
                      srcSet="/rohit-photo-360.webp 360w, /rohit-photo-720.webp 720w"
                      sizes="(max-width: 640px) 288px, 360px"
                    />
                    <img
                      src="/rohit-photo-720.webp"
                      srcSet="/rohit-photo-360.webp 360w, /rohit-photo-720.webp 720w"
                      sizes="(max-width: 640px) 288px, 360px"
                      alt={profile.name}
                      width={360}
                      height={360}
                      fetchPriority="high"
                      decoding="async"
                      className="w-64 h-64 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] lg:w-[360px] lg:h-[360px] rounded-full object-cover object-top"
                    />
                  </picture>
                </div>
              </div>

              {profile.openToWork && (
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-card/95 backdrop-blur-md border border-border rounded-full flex items-center gap-2 shadow-lg">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-xs font-semibold text-card-foreground whitespace-nowrap">
                    Open to Work
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-purple-500 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
