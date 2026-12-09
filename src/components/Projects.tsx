import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { Github, ExternalLink, Clock, Sparkles } from 'lucide-react';
import { projects } from '../data/projects';

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Featured Projects"
          subtitle="Production-focused systems across computer vision, real-time ML, and full-stack web engineering."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <GlassCard className="group h-full flex flex-col">
                <div className="relative h-52 overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute top-4 right-4">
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
                </div>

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
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-purple-400 transition-colors"
                    >
                      <Github size={17} /> Code
                    </a>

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
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
