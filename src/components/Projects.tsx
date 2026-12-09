import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import {
  Github,
  ExternalLink,
  Clock,
  Sparkles,
  Images,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { projects, type Project } from '../data/projects';

const Projects = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const activeGallery = activeProject?.gallery?.length
    ? activeProject.gallery
    : activeProject
      ? [{ src: activeProject.image, caption: activeProject.title }]
      : [];

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
      if (e.key === 'ArrowRight' && activeGallery.length > 1) {
        setSlideIndex((prev) => (prev + 1) % activeGallery.length);
      }
      if (e.key === 'ArrowLeft' && activeGallery.length > 1) {
        setSlideIndex((prev) => (prev - 1 + activeGallery.length) % activeGallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, activeGallery.length]);

  const openGallery = (project: Project) => {
    setActiveProject(project);
    setSlideIndex(0);
  };

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Featured Projects"
          subtitle="Production-focused systems across computer vision, real-time ML, and full-stack web engineering."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => {
            const screenCount = project.gallery?.length ?? 1;
            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <GlassCard className="group h-full flex flex-col">
                  <button
                    type="button"
                    onClick={() => openGallery(project)}
                    aria-label={`Inspect ${project.title} screenshots`}
                    className="relative h-52 w-full overflow-hidden bg-slate-950 text-left focus:outline-none"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      {screenCount > 1 && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono bg-black/70 text-white/90 border border-white/20 rounded-full backdrop-blur-sm">
                          <Images size={11} /> {screenCount}
                        </span>
                      )}
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-purple-500/90 text-white rounded-full shadow">
                          <Sparkles size={10} /> Featured
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 text-[11px] font-bold bg-purple-600/90 text-white rounded-full uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                  </button>

                  <div className="p-7 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {project.oneLiner}
                    </p>

                    {/* Key Metrics */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="text-[11px] font-mono px-2.5 py-1 bg-purple-500/10 border border-purple-500/25 text-purple-200 rounded-md"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>

                    {/* Highlights */}
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="space-y-1.5 mb-5">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-white/75">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-400 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 bg-white/5 border border-white/10 text-white/65 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-auto pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-4">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-purple-400 transition-colors"
                        >
                          <Github size={16} /> Code
                        </a>
                        {screenCount > 1 && (
                          <button
                            type="button"
                            onClick={() => openGallery(project)}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-white/70 hover:text-purple-300 transition-colors"
                          >
                            <Images size={14} /> Screens ({screenCount})
                          </button>
                        )}
                      </div>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-300 hover:text-purple-200 transition-colors"
                        >
                          <ExternalLink size={16} /> Live Demo
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/50">
                          <Clock size={13} /> {project.demoFallbackLabel ?? 'Live demo coming soon'}
                        </span>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Screenshot Lightbox */}
      {activeProject && (
        <div
          className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-white/15 bg-slate-950/95 p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h4 className="text-lg font-bold text-white">{activeProject.title}</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {activeGallery[slideIndex]?.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close screenshots"
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-black border border-white/10">
              <img
                src={activeGallery[slideIndex]?.src}
                alt={activeGallery[slideIndex]?.caption}
                className="w-full max-h-[68vh] object-contain mx-auto"
              />
              {activeGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) => (prev - 1 + activeGallery.length) % activeGallery.length)
                    }
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 border border-white/20 text-white hover:bg-purple-600 transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((prev) => (prev + 1) % activeGallery.length)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 border border-white/20 text-white hover:bg-purple-600 transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {activeGallery.length > 1 && (
              <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
                {activeGallery.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                      idx === slideIndex
                        ? 'border-purple-500 opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-80'
                    }`}
                  >
                    <img src={shot.src} alt={shot.caption} className="w-24 h-14 object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
