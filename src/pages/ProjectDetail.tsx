import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  ExternalLink,
  Github,
  PlayCircle,
} from 'lucide-react';
import { projects } from '../data/projects';
import { caseStudies, caseStudiesBySlug } from '../data/caseStudies';
import { SITE_META } from '../config/site';
import GlassCard from '../components/ui/GlassCard';
import ArchitectureDiagram from '../components/ui/ArchitectureDiagram';
import VideoModal from '../components/ui/VideoModal';
import BrandLogo from '../components/ui/BrandLogo';
import Footer from '../components/Footer';
import DitherCursor from '../components/DitherCursor';
import NotFound from './NotFound';
import { trackEvent } from '../lib/analytics';

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);
  const caseStudy = slug ? caseStudiesBySlug[slug] : undefined;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setSelectedIndex(0);
  }, [slug]);

  useEffect(() => {
    if (!project || !caseStudy) return;

    const prevTitle = document.title;
    const descMeta = document.querySelector('meta[name="description"]');
    const prevDesc = descMeta?.getAttribute('content') ?? SITE_META.description;

    document.title = `${project.title} | Rohit Suryawanshi`;
    descMeta?.setAttribute('content', caseStudy.metaDescription);
    trackEvent('case_study_open', { slug: project.slug });

    return () => {
      document.title = prevTitle || SITE_META.title;
      descMeta?.setAttribute('content', prevDesc);
    };
  }, [project, caseStudy]);

  if (!project || !caseStudy) {
    return <NotFound />;
  }

  const gallery = project.gallery?.length
    ? project.gallery
    : [{ src: project.image, caption: project.title }];
  const currentShot = gallery[selectedIndex] ?? gallery[0];

  const csIndex = caseStudies.findIndex((cs) => cs.slug === caseStudy.slug);
  const prevStudy = csIndex > 0 ? caseStudies[csIndex - 1] : null;
  const nextStudy = csIndex >= 0 && csIndex < caseStudies.length - 1 ? caseStudies[csIndex + 1] : null;
  const prevProject = prevStudy ? projects.find((p) => p.slug === prevStudy.slug) : null;
  const nextProject = nextStudy ? projects.find((p) => p.slug === nextStudy.slug) : null;

  return (
    <div className="min-h-screen bg-transparent text-foreground selection:bg-purple-500/30 flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-foreground focus:text-background focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>
      <DitherCursor
        ditherSize={5}
        radius={0.04}
        exponent={0.5}
        decay={0.019000000000000003}
        intensity={0.6}
        color="#8e01ff"
      />

      <header className="border-b border-border bg-background/80 backdrop-blur-lg sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" aria-label="Home">
            <BrandLogo size="sm" />
          </Link>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} /> Back to Projects
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 max-w-6xl mx-auto w-full px-6 py-12 space-y-10 focus:outline-none">
        {/* Header & Links */}
        <section>
          <span className="inline-block px-3.5 py-1 mb-4 text-xs font-bold uppercase tracking-wider bg-purple-600/10 text-purple-700 dark:text-purple-300 border border-purple-500/30 rounded-full">
            {project.category} · Case Study
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            {project.oneLiner}
          </p>

          <div className="flex flex-wrap gap-2 mt-5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-2.5 py-1 bg-foreground/5 border border-border text-foreground/80 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('project_click', { slug: project.slug, target: 'github' })}
              className="px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-bold inline-flex items-center gap-2 hover:bg-purple-500 hover:text-white transition-all"
            >
              <Github size={16} /> GitHub Repository
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('project_click', { slug: project.slug, target: 'live' })}
                className="px-5 py-2.5 rounded-full bg-purple-600 text-white text-sm font-bold inline-flex items-center gap-2 hover:bg-purple-500 transition-all"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            ) : (
              <span className="px-4 py-2 rounded-full bg-foreground/5 border border-border text-xs font-mono text-muted-foreground inline-flex items-center gap-2">
                <Clock size={14} /> {project.demoFallbackLabel ?? 'Live demo coming soon'}
              </span>
            )}
            {caseStudy.videoUrl && (
              <button
                type="button"
                onClick={() => {
                  trackEvent('project_click', { slug: project.slug, target: 'video' });
                  setIsVideoOpen(true);
                }}
                className="px-5 py-2.5 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-200 border border-purple-500/30 text-sm font-bold inline-flex items-center gap-2 hover:bg-purple-500/20 transition-all"
              >
                <PlayCircle size={16} /> Watch Demo
              </button>
            )}
          </div>
        </section>

        <VideoModal
          isOpen={isVideoOpen}
          title={project.title}
          videoUrl={caseStudy.videoUrl}
          onClose={() => setIsVideoOpen(false)}
        />

        {/* Screenshot Showcase */}
        <GlassCard className="p-4 sm:p-6" hover={false}>
          <div className="rounded-xl overflow-hidden bg-slate-950 border border-border">
            <img
              src={currentShot.src}
              alt={currentShot.caption}
              width={1280}
              height={720}
              decoding="async"
              fetchPriority="high"
              className="w-full max-h-[68vh] object-contain mx-auto"
            />
          </div>
          <p className="mt-3 text-xs sm:text-sm text-muted-foreground font-mono">
            {currentShot.caption}
          </p>
          {gallery.length > 1 && (
            <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-1">
              {gallery.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                  className={`shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                    idx === selectedIndex
                      ? 'border-purple-500 opacity-100'
                      : 'border-transparent opacity-50 hover:opacity-80'
                  }`}
                >
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    width={112}
                    height={64}
                    loading="lazy"
                    decoding="async"
                    className="w-28 h-16 object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Optional Demo Video */}
        {caseStudy.videoUrl && (
          <section className="rounded-2xl border border-border bg-foreground/[0.02] p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Demo Video</h2>
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
              <iframe
                src={caseStudy.videoUrl}
                title={`${project.title} demo video`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </section>
        )}

        {/* Results Metric Cards */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">Results</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {caseStudy.results.map((metric) => (
              <GlassCard key={metric.label} className="p-5" hover={false}>
                <div className="text-xs font-mono uppercase tracking-wider text-purple-700 dark:text-purple-300 mb-1">
                  {metric.label}
                </div>
                <div className="text-2xl font-bold text-card-foreground">{metric.value}</div>
                {metric.detail && (
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{metric.detail}</p>
                )}
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Problem */}
        <section className="rounded-2xl border border-border bg-foreground/[0.02] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-foreground mb-3">Problem</h2>
          <p className="text-muted-foreground leading-relaxed">{caseStudy.problem}</p>
        </section>

        {/* Approach & Architecture */}
        <section className="rounded-2xl border border-border bg-foreground/[0.02] p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-foreground mb-3">Approach / Architecture</h2>
            <p className="text-muted-foreground leading-relaxed">{caseStudy.approachSummary}</p>
          </div>
          <ArchitectureDiagram
            nodes={caseStudy.diagram.nodes}
            edges={caseStudy.diagram.edges}
          />
        </section>

        {/* Key Design Decisions */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">Key Design Decisions</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {caseStudy.designDecisions.map((item, i) => (
              <GlassCard key={item.decision} className="p-6" hover={false}>
                <div className="text-xs font-mono text-purple-700 dark:text-purple-300 mb-2">
                  Decision 0{i + 1}
                </div>
                <h3 className="text-base font-bold text-card-foreground mb-2">{item.decision}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-blue-700 dark:text-blue-300">Why: </span>
                  {item.why}
                </p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Limitations & What I'd Improve Next */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-foreground/[0.02] p-6">
            <h2 className="text-lg font-bold text-foreground mb-3">Limitations</h2>
            <ul className="space-y-2.5">
              {caseStudy.limitations.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-foreground/[0.02] p-6">
            <h2 className="text-lg font-bold text-foreground mb-3">What I&apos;d Improve Next</h2>
            <ul className="space-y-2.5">
              {caseStudy.improvements.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Case study navigation"
          className="pt-6 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group flex items-center gap-3 px-5 py-3.5 rounded-xl border border-border bg-foreground/[0.03] hover:border-purple-500/50 transition-all"
            >
              <ArrowLeft size={18} className="text-purple-400 group-hover:-translate-x-0.5 transition-transform" />
              <div>
                <div className="text-[11px] font-mono uppercase text-muted-foreground">Previous</div>
                <div className="text-sm font-bold text-foreground">{prevProject.title}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-end gap-3 px-5 py-3.5 rounded-xl border border-border bg-foreground/[0.03] hover:border-purple-500/50 transition-all text-right"
            >
              <div>
                <div className="text-[11px] font-mono uppercase text-muted-foreground">Next</div>
                <div className="text-sm font-bold text-foreground">{nextProject.title}</div>
              </div>
              <ArrowRight size={18} className="text-purple-400 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          )}
        </nav>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
