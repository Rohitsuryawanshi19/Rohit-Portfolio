import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter, ArrowRight, Download } from 'lucide-react';

const titles = [
  "AI Engineer",
  "Machine Learning Enthusiast",
  "Deep Learning Developer",
  "Computer Vision Developer",
  "Generative AI Explorer"
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const speed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentTitle) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      } else {
        setDisplayText(currentTitle.substring(0, isDeleting ? displayText.length - 1 : displayText.length + 1));
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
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
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-purple-400 uppercase bg-purple-400/10 rounded-full border border-purple-400/20">
              Available for Opportunities
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground mb-6">
              ROHIT <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">SURYAVANSHI</span>
            </h1>
            
            <div className="h-12 mb-8">
              <p className="text-2xl md:text-3xl font-mono text-muted-foreground">
                {displayText}<span className="animate-pulse">|</span>
              </p>
            </div>

            <p className="max-w-2xl text-lg text-muted-foreground mb-10 leading-relaxed lg:mx-0 mx-auto">
              Passionate AI Engineer specializing in Deep Learning and Computer Vision. 
              Building the next generation of intelligent systems with a focus on real-world impact and technical excellence.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12">
              <motion.a
                href="/resume.pdf"
                download="resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-foreground text-background rounded-full font-bold flex items-center gap-2 hover:bg-purple-500 hover:text-white transition-all"
              >
                Download Resume <Download size={18} />
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-foreground/5 text-foreground border border-border rounded-full font-bold flex items-center gap-2 hover:bg-foreground/10 transition-all"
              >
                Contact Me <ArrowRight size={18} />
              </motion.button>
            </div>

            <div className="flex justify-center lg:justify-start gap-6">
              {[
                { icon: Github, href: "https://github.com/Rohitsuryawanshi19" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/rohit-suryawanshi-54147228a/" },
                { icon: Twitter, href: "https://x.com/Rohitttt_05" },
                { icon: Mail, href: "mailto:rohitks1905@gmail.com" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="p-3 rounded-full bg-foreground/5 border border-border text-muted-foreground hover:text-foreground hover:border-purple-500/50 transition-all"
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Profile Photo */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-shrink-0 lg:-ml-24 lg:mt-12"
          >
            <div className="relative">
              {/* Outer glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-full blur-2xl animate-pulse-slow" />
              
              {/* Gradient border ring */}
              <div className="relative p-[3px] rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-purple-600">
                {/* Inner container */}
                <div className="rounded-full overflow-hidden bg-background p-[3px]">
                  <motion.img
                    src="/rohit-photo.jpg"
                    alt="Rohit Suryavanshi"
                    className="w-72 h-72 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px] rounded-full object-cover object-top"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  />
                </div>
              </div>

              {/* Decorative floating elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-purple-500/20 rounded-full border border-purple-500/30 backdrop-blur-sm"
                animate={{ y: [0, -12, 0], x: [0, 4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -bottom-2 -left-6 w-6 h-6 bg-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm"
                animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
              <motion.div
                className="absolute top-1/2 -right-8 w-4 h-4 bg-purple-400/30 rounded-full"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />

              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, type: "spring" }}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-background/80 backdrop-blur-md border border-border rounded-full flex items-center gap-2 shadow-lg"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-medium text-foreground whitespace-nowrap">Open to Work</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-purple-500 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;