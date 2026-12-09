import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import { profile } from '../data/profile';

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Featured Projects"
          subtitle="Selected work across full-stack engineering and applied AI/ML."
        />

        {projects.length === 0 ? (
          <GlassCard className="p-8 max-w-2xl" hover={false}>
            <p className="text-muted-foreground mb-4">
              Project case studies are being curated. Explore all repositories on GitHub in the meantime.
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors"
            >
              <Github size={18} /> View GitHub Profile
            </a>
          </GlassCard>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="group h-full flex flex-col">
                  {project.image && (
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1 text-xs font-bold bg-purple-500 text-white rounded-full uppercase tracking-wider">
                          {project.category}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-8 flex-grow flex flex-col">
                    {!project.image && (
                      <span className="px-3 py-1 mb-4 w-fit text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full uppercase tracking-wider">
                        {project.category}
                      </span>
                    )}
                    <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                    <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-1 bg-white/5 border border-white/10 text-white/60 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {(project.githubUrl || project.liveUrl) && (
                      <div className="mt-auto flex items-center gap-4">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm font-bold text-white hover:text-purple-400 transition-colors"
                          >
                            <Github size={18} /> Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm font-bold text-white hover:text-purple-400 transition-colors"
                          >
                            <ExternalLink size={18} /> Live
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
