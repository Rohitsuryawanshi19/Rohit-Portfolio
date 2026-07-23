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

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-purple-400 uppercase bg-purple-400/10 rounded-full border border-purple-400/20">
            Available for Opportunities
          </span>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-foreground mb-6">
            ROHIT <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">SURYAVANSHI</span>
          </h1>
          
          <div className="h-12 mb-8">
            <p className="text-2xl md:text-3xl font-mono text-muted-foreground">
              {displayText}<span className="animate-pulse">|</span>
            </p>
          </div>

          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10 leading-relaxed">
            Passionate AI Engineer specializing in Deep Learning and Computer Vision. 
            Building the next generation of intelligent systems with a focus on real-world impact and technical excellence.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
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

          <div className="flex justify-center gap-6">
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