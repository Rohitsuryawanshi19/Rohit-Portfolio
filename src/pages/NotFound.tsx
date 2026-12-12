import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import BrandLogo from '../components/ui/BrandLogo';
import { profile } from '../data/profile';

const NotFound: React.FC = () => {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-background text-foreground focus:outline-none"
    >
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <Link to="/" aria-label="Go to homepage">
            <BrandLogo size="md" />
          </Link>
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-xs font-mono font-bold text-purple-700 dark:text-purple-300">
          404 · Not Found
        </span>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Page not found
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          That route does not exist on this portfolio. Head back home or open my resume.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-bold text-background hover:bg-purple-600 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> Back to homepage
          </Link>
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-5 py-3 text-sm font-semibold text-card-foreground hover:border-purple-500/50 transition-colors"
          >
            <FileText size={16} /> View Resume
          </Link>
        </div>

        <p className="pt-8 text-xs font-mono text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </main>
  );
};

export default NotFound;
