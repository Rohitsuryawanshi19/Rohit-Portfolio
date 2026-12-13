import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, ArrowUp, FileText } from 'lucide-react';
import BrandLogo from './ui/BrandLogo';
import { profile } from '../data/profile';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print py-12 border-t border-border bg-transparent">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <a href="#home" aria-label="Back to top">
            <BrandLogo size="sm" />
          </a>

          <p className="text-muted-foreground text-sm text-center">
            © {new Date().getFullYear()} {profile.name}. Built with precision and intelligence.
          </p>

          <div className="flex items-center gap-4">
            <Link
              to="/resume"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-foreground/5 border border-border text-xs font-mono text-muted-foreground hover:text-foreground hover:border-purple-500/40 transition-colors"
            >
              <FileText size={14} /> Resume
            </Link>
            {[
              { icon: Github, href: profile.github, label: 'GitHub' },
              { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
              { icon: Twitter, href: profile.x, label: 'X (Twitter)' },
            ].map((social) => (
              <a
                key={social.label}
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
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-2 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition-all shadow-lg shadow-purple-500/20"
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
