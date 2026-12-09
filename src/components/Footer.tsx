import React from 'react';
import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';
import BrandLogo from './ui/BrandLogo';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <a href="#home" aria-label="Back to top">
            <BrandLogo size="sm" />
          </a>

          <p className="text-muted-foreground text-sm text-center">
            © {new Date().getFullYear()} Rohit Suryawanshi. Built with precision and intelligence.
          </p>

          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: "https://github.com/Rohitsuryawanshi19", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/rohit-suryawanshi-54147228a/", label: "LinkedIn" },
              { icon: Twitter, href: "https://x.com/Rohitttt_05", label: "X (Twitter)" }
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="p-2 rounded-full bg-foreground/5 text-muted-foreground hover:text-foreground hover:bg-foreground/10 transition-all"
              >
                <social.icon size={20} />
              </a>
            ))}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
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
