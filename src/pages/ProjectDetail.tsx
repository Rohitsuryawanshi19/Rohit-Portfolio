import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';
import GlassCard from '../components/ui/GlassCard';
import BrandLogo from '../components/ui/BrandLogo';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';
import NotFound from './NotFound';

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setSelectedIndex(0);
  }, [slug]);

  if (!project) {
    return <NotFound />;
  }

  const gallery = project.gallery?.length
    ? project.gallery
    : [{ src: project.image, caption: project.title }];
  const currentShot = gallery[selectedIndex] ?? gallery[0];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-purple-500/30 flex flex-col">
      <CustomCursor />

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

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <span className="inline-block px-3.5 py-1 mb-4 text-xs font-bold uppercase tracking-wider bg-purple-600/20 text-purple-300 border border-purple-500/30 rounded-full">
            {project.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            {project.oneLiner}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-bold inline-flex items-center gap-2 hover:bg-purple-500 hover:text-white transition-all"
            >
              <Github size={16} /> View on GitHub
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-purple-600 text-white text-sm font-bold inline-flex items-center gap-2 hover:bg-purple-500 transition-all"
              >
                <ExternalLink size={16} /> Open Live Demo
              </a>
            ) : (
              <span className="px-4 py-2 rounded-full bg-foreground/5 border border-border text-xs font-mono text-muted-foreground inline-flex items-center gap-2">
                <Clock size={14} /> {project.demoFallbackLabel ?? 'Live demo coming soon'}
              </span>
            )}
          </div>
        </div>

        {/* Screenshot Showcase */}
        <GlassCard className="p-4 sm:p-6 mb-10" hover={false}>
          <div className="rounded-xl overflow-hidden bg-slate-950 border border-white/10">
            <img
              src={currentShot.src}
              alt={currentShot.caption}
              width={1280}
              height={720}
              className="w-full max-h-[70vh] object-contain mx-auto"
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
                    className="w-28 h-16 object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <GlassCard className="p-6" hover={false}>
            <h2 className="text-lg font-bold text-white mb-4">Key Metrics</h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.metrics.map((metric) => (
                <span
                  key={metric}
                  className="text-xs font-mono px-3 py-1.5 bg-purple-500/10 border border-purple-500/25 text-purple-200 rounded-md"
                >
                  {metric}
                </span>
              ))}
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <>
                <h3 className="text-sm font-bold uppercase tracking-wider text-white/70 mb-3">
                  Engineering Highlights
                </h3>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </GlassCard>

          <GlassCard className="p-6" hover={false}>
            <h2 className="text-lg font-bold text-white mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-3 py-1.5 bg-white/5 border border-white/10 text-white/80 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
