import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import VideoModal from './ui/VideoModal';
import {
  Github,
  ExternalLink,
  Clock,
  Sparkles,
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  FolderGit2,
  PlayCircle,
  Star,
} from 'lucide-react';
import { projects, type Project, type ProjectTrack } from '../data/projects';
import { caseStudiesBySlug } from '../data/caseStudies';
import { profile } from '../data/profile';
import { trackEvent } from '../lib/analytics';
import { normalizeTechName } from '../lib/tech';

type FilterTab = 'All' | ProjectTrack;
const FILTER_TABS: FilterTab[] = ['All', 'AI-ML', 'Full-Stack'];

interface RepoSummary {
  name: string;
  htmlUrl: string;
  stars: number;
  updatedLabel: string;
}

interface ProjectsProps {
  selectedSkill?: string | null;
  onSelectSkill?: (skill: string | null) => void;
}

interface ProjectCardProps {
  project: Project;
  index: number;
  compact?: boolean;
  selectedSkill?: string | null;
  onSelectSkill?: (skill: string | null) => void;
  onOpenGallery: (project: Project) => void;
  onOpenVideo: (project: Project, videoUrl: string) => void;
}

function formatRepoDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  compact = false,
  selectedSkill,
  onSelectSkill,
  onOpenGallery,
  onOpenVideo,
}) => {
  const screenCount = project.gallery?.length ?? 1;
  const resolvedVideoUrl = project.videoUrl ?? caseStudiesBySlug[project.slug]?.videoUrl ?? null;
  const normalizedSelected = selectedSkill ? normalizeTechName(selectedSkill) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
    >
      <GlassCard className="group h-full flex flex-col">
        <button
          type="button"
          onClick={() => onOpenGallery(project)}
          aria-label={`Preview ${project.title} screenshots`}
          className={`relative w-full overflow-hidden bg-slate-950 text-left focus:outline-none ${
            compact ? 'h-44' : 'h-56'
          }`}
        >
          <img
            src={project.image}
            alt={`${project.title} preview screenshot`}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <div className="absolute top-3 right-3 flex items-center gap-2">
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
          <div className="absolute bottom-3 left-4">
            <span className="px-3 py-1 text-[11px] font-bold bg-purple-600/90 text-white rounded-full uppercase tracking-wider">
              {project.category}
            </span>
          </div>
        </button>

        <div className={`${compact ? 'p-5' : 'p-7'} flex-grow flex flex-col`}>
          <h3
            className={`${
              compact ? 'text-lg' : 'text-xl'
            } font-bold text-card-foreground mb-2 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors`}
          >
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
            {project.oneLiner}
          </p>

          {/* Metrics */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="text-[11px] font-mono px-2.5 py-1 bg-purple-500/10 border border-purple-500/25 text-purple-700 dark:text-purple-200 rounded-md"
              >
                {metric}
              </span>
            ))}
          </div>

          {/* Highlights on featured cards */}
          {!compact && project.highlights && project.highlights.length > 0 && (
            <ul className="space-y-1.5 mb-4">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Clickable Stack Chips */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.stack.map((tech) => {
              const active =
                normalizedSelected !== null &&
                normalizeTechName(tech) === normalizedSelected;
              return (
                <button
                  key={tech}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectSkill?.(active ? null : tech)}
                  title={`Filter projects by ${tech}`}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${
                    active
                      ? 'bg-purple-600 border-purple-600 text-white'
                      : 'bg-muted/80 border-border text-card-foreground/80 hover:border-purple-500/50 hover:text-purple-700 dark:hover:text-purple-300'
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="mt-auto pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3.5">
              {Boolean(caseStudiesBySlug[project.slug]) && (
                <Link
                  to={`/projects/${project.slug}`}
                  onClick={() => trackEvent('project_click', { slug: project.slug, target: 'case_study' })}
                  className="inline-flex items-center gap-1 text-sm font-bold text-purple-700 dark:text-purple-300 hover:text-purple-600 dark:hover:text-purple-200 transition-colors"
                >
                  Case study <ArrowUpRight size={15} />
                </Link>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('project_click', { slug: project.slug, target: 'github' })}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-card-foreground hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
              >
                <Github size={16} /> GitHub
              </a>
              {resolvedVideoUrl && (
                <button
                  type="button"
                  onClick={() => onOpenVideo(project, resolvedVideoUrl)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-700 dark:text-purple-300 hover:text-purple-600 dark:hover:text-purple-200 transition-colors"
                >
                  <PlayCircle size={15} /> Demo Video
                </button>
              )}
            </div>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('project_click', { slug: project.slug, target: 'live' })}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 dark:text-blue-300 hover:text-blue-600 dark:hover:text-blue-200 transition-colors"
              >
                <ExternalLink size={15} /> Live
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                <Clock size={13} /> {project.demoFallbackLabel ?? 'Live demo coming soon'}
              </span>
            )}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};

const Projects: React.FC<ProjectsProps> = ({ selectedSkill = null, onSelectSkill }) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [publicRepos, setPublicRepos] = useState<number | null>(null);
  const [pinnedRepos, setPinnedRepos] = useState<RepoSummary[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState<{ title: string; url: string } | null>(null);

  useEffect(() => {
    if (selectedSkill) {
      setActiveTab('All');
    }
  }, [selectedSkill]);

  useEffect(() => {
    const controller = new AbortController();

    fetch('https://api.github.com/users/Rohitsuryawanshi19/repos?per_page=100&sort=updated', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!Array.isArray(data)) return;

        setPublicRepos(data.length);

        const repoMap = new Map<string, {
          name: string;
          html_url: string;
          stargazers_count: number;
          pushed_at: string;
        }>();

        for (const repo of data) {
          if (repo && typeof repo.html_url === 'string') {
            repoMap.set(repo.html_url.toLowerCase(), repo);
          }
        }

        const matched: RepoSummary[] = [];
        for (const proj of projects) {
          const hit = repoMap.get(proj.githubUrl.toLowerCase());
          if (hit) {
            matched.push({
              name: hit.name,
              htmlUrl: hit.html_url,
              stars: typeof hit.stargazers_count === 'number' ? hit.stargazers_count : 0,
              updatedLabel: formatRepoDate(hit.pushed_at),
            });
          }
        }
        setPinnedRepos(matched);
      })
      .catch(() => {
        // Silently hide GitHub stats and pinned repo strip on network or rate-limit errors
      });

    return () => controller.abort();
  }, []);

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

  const filtered = useMemo(() => {
    const byTrack =
      activeTab === 'All' ? projects : projects.filter((p) => p.track === activeTab);
    if (!selectedSkill) return byTrack;
    const target = normalizeTechName(selectedSkill);
    return byTrack.filter((p) =>
      p.stack.some((tech) => normalizeTechName(tech) === target)
    );
  }, [activeTab, selectedSkill]);

  const featuredProjects = filtered.filter((p) => p.featured);
  const otherProjects = filtered.filter((p) => !p.featured);

  const openGallery = (project: Project) => {
    trackEvent('project_click', { slug: project.slug, target: 'gallery' });
    setActiveProject(project);
    setSlideIndex(0);
  };

  const openVideo = (project: Project, videoUrl: string) => {
    trackEvent('project_click', { slug: project.slug, target: 'video' });
    setActiveVideo({ title: project.title, url: videoUrl });
  };

  return (
    <section id="projects" className="py-24 bg-transparent overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Featured Projects"
          subtitle="Production-focused systems across computer vision, real-time ML, and full-stack web engineering."
        />

        {/* Filter Tabs, Skill Chip & Optional GitHub Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 max-w-full">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex max-w-full flex-wrap items-center gap-1 p-1 rounded-full bg-foreground/5 border border-border"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {selectedSkill && (
              <button
                type="button"
                onClick={() => onSelectSkill?.(null)}
                aria-label={`Clear ${selectedSkill} filter`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/15 border border-purple-500/35 text-xs font-mono font-semibold text-purple-700 dark:text-purple-200 hover:bg-purple-500/25 transition-colors"
              >
                <span>Skill: {selectedSkill}</span>
                <X size={13} />
              </button>
            )}
          </div>

          {publicRepos !== null && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-foreground/5 border border-border text-[11px] sm:text-xs font-mono text-muted-foreground hover:text-foreground hover:border-purple-500/40 transition-colors"
            >
              <FolderGit2 size={14} className="text-purple-600 dark:text-purple-400 shrink-0" />
              <span>GitHub: {publicRepos} public repos</span>
            </a>
          )}
        </div>

        {/* Empty Filter State */}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              No projects match the current filter combination
              {selectedSkill ? ` (${selectedSkill})` : ''}.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectSkill?.(null);
                setActiveTab('All');
              }}
              className="px-4 py-2 rounded-full bg-foreground text-background text-xs font-bold hover:bg-purple-600 hover:text-white transition-colors"
            >
              Show all projects
            </button>
          </div>
        )}

        {/* Featured Large Cards */}
        {featuredProjects.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i}
                selectedSkill={selectedSkill}
                onSelectSkill={onSelectSkill}
                onOpenGallery={openGallery}
                onOpenVideo={openVideo}
              />
            ))}
          </div>
        )}

        {/* Secondary Compact Cards */}
        {otherProjects.length > 0 && (
          <div
            className={`grid md:grid-cols-2 gap-6 ${
              featuredProjects.length > 0 ? 'mt-8' : ''
            }`}
          >
            {otherProjects.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i}
                compact
                selectedSkill={selectedSkill}
                onSelectSkill={onSelectSkill}
                onOpenGallery={openGallery}
                onOpenVideo={openVideo}
              />
            ))}
          </div>
        )}

        {/* Pinned GitHub Repos Strip (hidden silently if API fails) */}
        {pinnedRepos.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                Pinned Repositories (Live GitHub Metadata)
              </h3>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-purple-700 dark:text-purple-300 hover:underline"
              >
                View profile
              </a>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {pinnedRepos.map((repo) => (
                <a
                  key={repo.htmlUrl}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 rounded-xl border border-border bg-card/80 p-3.5 hover:border-purple-500/40 transition-colors flex flex-col justify-between gap-2"
                >
                  <span className="text-xs font-bold text-card-foreground truncate">
                    {repo.name}
                  </span>
                  <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Star size={11} className="text-amber-500" />
                      {repo.stars}
                    </span>
                    {repo.updatedLabel && <span>{repo.updatedLabel}</span>}
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Demo Video Modal */}
      <VideoModal
        isOpen={Boolean(activeVideo)}
        title={activeVideo?.title ?? ''}
        videoUrl={activeVideo?.url ?? null}
        onClose={() => setActiveVideo(null)}
      />

      {/* Screenshot Lightbox */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} screenshots`}
          className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-white/15 bg-slate-950/95 p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{activeProject.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300">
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
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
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
                    aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                    className={`shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                      idx === slideIndex
                        ? 'border-purple-500 opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-80'
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.caption}
                      width={96}
                      height={56}
                      loading="lazy"
                      decoding="async"
                      className="w-24 h-14 object-cover object-top"
                    />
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
