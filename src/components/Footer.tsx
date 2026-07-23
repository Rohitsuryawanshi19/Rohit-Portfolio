import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, ArrowUp, Cpu } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/10 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Cpu className="w-5 h-5 text-purple-500" />
            </div>
            <span className="text-lg font-bold tracking-tighter text-white">Rohittt</span>
          </div>

          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Rohit Suryavanshi. Built with precision and intelligence.
          </p>

          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: "https://github.com/Rohitsuryawanshi19" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/rohit-suryawanshi-54147228a/" },
              { icon: Twitter, href: "https://x.com/Rohitttt_05" }
            ].map((social, i) => (
              <a 
                key={i} 
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 text-muted-foreground hover:text-white hover:bg-white/10 transition-all"
              >
                <social.icon size={20} />
              </a>
            ))}
            <button 
              onClick={scrollToTop}
              className="p-2 rounded-full bg-purple-500 text-white hover:bg-purple-600 transition-all shadow-lg shadow-purple-500/20"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;