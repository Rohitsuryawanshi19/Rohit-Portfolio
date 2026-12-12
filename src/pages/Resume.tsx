import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, ExternalLink, Printer } from 'lucide-react';
import BrandLogo from '../components/ui/BrandLogo';
import Footer from '../components/Footer';
import { profile } from '../data/profile';
import { educationData } from '../data/education';
import { experiences } from '../data/experience';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';
import { leadershipRoles, hackathons } from '../data/leadership';
import { certifications } from '../data/certifications';
import { SITE_META } from '../config/site';
import { trackEvent } from '../lib/analytics';

const Resume: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
    const prevTitle = document.title;
    const descMeta = document.querySelector('meta[name="description"]');
    const prevDesc = descMeta?.getAttribute('content') ?? SITE_META.description;

    document.title = `Resume | ${profile.name}`;
    descMeta?.setAttribute(
      'content',
      `${profile.name} — ${profile.headline} resume, education, skills, internship experience, and project metrics.`
    );

    return () => {
      document.title = prevTitle || SITE_META.title;
      descMeta?.setAttribute('content', prevDesc);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-foreground focus:text-background focus:font-semibold"
      >
        Skip to content
      </a>

      <header className="no-print border-b border-border bg-background/85 backdrop-blur-lg sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <Link to="/" aria-label="Home">
            <BrandLogo size="sm" />
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={15} /> Portfolio
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-card text-xs sm:text-sm font-semibold text-card-foreground hover:border-purple-500/50 transition-colors"
            >
              <Printer size={15} /> Print
            </button>
            <a
              href={profile.resumePath}
              download={profile.resumeDownloadName}
              onClick={() => trackEvent('resume_download', { location: 'resume_page' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs sm:text-sm font-bold hover:opacity-95 transition-opacity"
            >
              <Download size={15} /> Download PDF
            </a>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 max-w-5xl mx-auto w-full px-6 py-10 space-y-8 focus:outline-none"
      >
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Resume
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {profile.name} · {profile.headline}
            </p>
          </div>
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-700 dark:text-purple-300 hover:underline"
          >
            Open raw PDF in new tab <ExternalLink size={14} />
          </a>
        </div>

        {/* Embedded PDF Viewer (hidden when printing so native HTML summary prints cleanly) */}
        <section
          aria-label="Embedded resume PDF"
          className="no-print rounded-2xl border border-border bg-card overflow-hidden shadow-sm"
        >
          <iframe
            src={profile.resumePath}
            title={`${profile.name} Resume PDF`}
            loading="lazy"
            className="w-full h-[78vh] min-h-[540px] bg-white"
          />
        </section>

        {/* Printable + Screen-Readable Text Summary */}
        <article
          aria-label="Printable resume summary"
          className="rounded-2xl border border-border bg-card text-card-foreground p-6 sm:p-8 space-y-6 print:border-none print:p-0 print:shadow-none"
        >
          <div className="border-b border-border pb-4">
            <h2 className="text-2xl font-bold">{profile.name}</h2>
            <p className="text-sm font-medium text-purple-700 dark:text-purple-300 mt-0.5">
              {profile.headline} · {profile.location}
            </p>
            <p className="text-xs font-mono text-muted-foreground mt-2 break-words">
              {profile.email} · {profile.github} · {profile.linkedin}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2">
              Education
            </h3>
            {educationData.map((edu) => (
              <div key={edu.degree} className="flex flex-wrap justify-between gap-2 text-sm">
                <div>
                  <span className="font-bold">{edu.degree}</span> — {edu.institution}
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {edu.grade} · {edu.duration}
                </span>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2">
              Experience
            </h3>
            {experiences.map((exp) => (
              <div key={exp.company} className="space-y-1.5 text-sm">
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="font-bold">
                    {exp.role} · {exp.company} ({exp.location})
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  {exp.achievements.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2">
              Selected Projects
            </h3>
            <div className="space-y-2.5 text-sm">
              {projects.map((proj) => (
                <div key={proj.slug}>
                  <div className="font-bold">
                    {proj.title}{' '}
                    <span className="font-mono text-xs font-normal text-muted-foreground">
                      ({proj.metrics.join(' · ')})
                    </span>
                  </div>
                  <p className="text-muted-foreground">{proj.oneLiner}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2">
              Technical Skills
            </h3>
            <div className="space-y-1 text-sm">
              {skillCategories.map((cat) => (
                <p key={cat.title}>
                  <span className="font-semibold">{cat.title}:</span>{' '}
                  <span className="text-muted-foreground">{cat.skills.join(', ')}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Leadership & Hackathons
              </h3>
              <ul className="space-y-1 text-muted-foreground">
                {leadershipRoles.map((r) => (
                  <li key={`${r.role}-${r.organization}`}>
                    {r.role}, {r.organization} {r.period ? `(${r.period})` : ''}
                  </li>
                ))}
                {hackathons.map((h) => (
                  <li key={h.event}>
                    {h.event} — {h.team}: {h.project} ({h.role})
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Certifications
              </h3>
              <ul className="space-y-1 text-muted-foreground">
                {certifications.map((c) => (
                  <li key={c.title}>
                    {c.title}
                    {c.org ? ` (${c.org})` : ''}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default Resume;
