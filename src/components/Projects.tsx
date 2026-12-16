import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from './ui/SectionHeading';
import VideoModal from './ui/VideoModal';
import ConcaveCarousel from './ConcaveCarousel';
import { useTheme } from '../context/useTheme';
import {
  Github,
  ExternalLink,
  Clock,
  Sparkles,
  X,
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
  selectedSkill?: string | null;
  onSelectSkill?: (skill: string | null) => void;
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
  selectedSkill,
  onSelectSkill,
  onOpenVideo,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const resolvedVideoUrl = project.videoUrl ?? caseStudiesBySlug[project.slug]?.videoUrl ?? null;
  const normalizedSelected = selectedSkill ? normalizeTechName(selectedSkill) : null;
  const cardIndex = String(index + 1).padStart(2, '0');
  const visibleStack = project.stack.slice(0, 6);
  const extraStackCount = project.stack.length - visibleStack.length;

  return (
    <div
      style={{
        background: isDark
          ? 'linear-gradient(145deg, rgba(24, 20, 38, 0.96) 0%, rgba(12, 11, 20, 0.97) 100%)'
          : 'linear-gradient(145deg, rgba(255, 255, 255, 0.97) 0%, rgba(245, 243, 255, 0.96) 100%)',
      }}
      className="group relative h-full w-full rounded-[11px] border border-border hover:border-purple-500/45 p-5 sm:p-6 flex flex-col justify-between gap-3 backdrop-blur-md transition-colors duration-300 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full blur-2xl opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.4) 0%, rgba(59,130,246,0.18) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 flex flex-col gap-2.5 min-h-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-muted-foreground">
              #{cardIndex}
            </span>
            <span className="px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold bg-purple-600/90 text-white rounded-full uppercase tracking-wider">
              {project.category}
            </span>
          </div>
          {project.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-purple-500/15 text-purple-700 dark:text-purple-200 border border-purple-500/30 rounded-full">
              <Sparkles size={10} /> Featured
            </span>
          )}
        </div>

        <div>
          <h3 className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-card-foreground leading-tight truncate group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-xs sm:text-sm mt-1.5 leading-snug line-clamp-2">
            {project.oneLiner}
          </p>
        </div>

        {/* Metrics */}
        <div className="flex flex-wrap gap-1.5">
          {project.metrics.slice(0, 3).map((metric) => (
            <span
              key={metric}
              className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 bg-purple-500/10 border border-purple-500/25 text-purple-700 dark:text-purple-200 rounded-md"
            >
              {metric}
            </span>
          ))}
        </div>

        {/* Clickable Stack Chips */}
        <div className="flex flex-wrap gap-1.5">
          {visibleStack.map((tech) => {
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
                className={`text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded border transition-colors ${
                  active
                    ? 'bg-purple-600 border-purple-600 text-white'
                    : 'bg-muted/70 border-border text-card-foreground/85 hover:border-purple-500/50 hover:text-purple-700 dark:hover:text-purple-300'
                }`}
              >
                {tech}
              </button>
            );
          })}
          {extraStackCount > 0 && (
            <span className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded border border-border/60 text-muted-foreground">
              +{extraStackCount}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="relative z-10 pt-3 border-t border-border/80 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div className="flex flex-wrap items-center gap-3.5">
          {Boolean(caseStudiesBySlug[project.slug]) && (
            <Link
              to={`/projects/${project.slug}`}
              onClick={() => trackEvent('project_click', { slug: project.slug, target: 'case_study' })}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-purple-700 dark:text-purple-300 hover:text-purple-600 dark:hover:text-purple-200 transition-colors"
            >
              Case study <ArrowUpRight size={14} />
            </Link>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('project_click', { slug: project.slug, target: 'github' })}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-card-foreground hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
          >
            <Github size={14} /> GitHub
          </a>
          {resolvedVideoUrl && (
            <button
              type="button"
              onClick={() => onOpenVideo(project, resolvedVideoUrl)}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-purple-700 dark:text-purple-300 hover:text-purple-600 dark:hover:text-purple-200 transition-colors"
            >
              <PlayCircle size={14} /> Demo
            </button>
          )}
        </div>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('project_click', { slug: project.slug, target: 'live' })}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-blue-700 dark:text-blue-300 hover:text-blue-600 dark:hover:text-blue-200 transition-colors"
          >
            <ExternalLink size={14} /> Live
          </a>
        ) : (
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground">
            <Clock size={12} /> {project.demoFallbackLabel ?? 'Live demo coming soon'}
          </span>
        )}
      </div>
    </div>
  );
};

const Projects: React.FC<ProjectsProps> = ({ selectedSkill = null, onSelectSkill }) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [publicRepos, setPublicRepos] = useState<number | null>(null);
  const [pinnedRepos, setPinnedRepos] = useState<RepoSummary[]>([]);
  const [activeVideo, setActiveVideo] = useState<{ title: string; url: string } | null>(null);
  const runwayRef = useRef<HTMLDivElement>(null);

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

  const filtered = useMemo(() => {
    const byTrack =
      activeTab === 'All' ? projects : projects.filter((p) => p.track === activeTab);
    if (!selectedSkill) return byTrack;
    const target = normalizeTechName(selectedSkill);
    return byTrack.filter((p) =>
      p.stack.some((tech) => normalizeTechName(tech) === target)
    );
  }, [activeTab, selectedSkill]);

  const openVideo = (project: Project, videoUrl: string) => {
    trackEvent('project_click', { slug: project.slug, target: 'video' });
    setActiveVideo({ title: project.title, url: videoUrl });
  };

  const getScrollProgress = useCallback(() => {
    const runway = runwayRef.current;
    if (!runway) return 0;
    const rect = runway.getBoundingClientRect();
    const maxScroll = Math.max(1, runway.offsetHeight - window.innerHeight);
    return Math.min(1, Math.max(0, -rect.top / maxScroll));
  }, []);

  const runwayHeightStyle =
    filtered.length > 1
      ? { height: `${100 + (filtered.length - 1) * 75}vh` }
      : undefined;

  return (
    <section id="projects" className="bg-transparent overflow-x-clip">
      <div ref={runwayRef} style={runwayHeightStyle} className="relative">
        <div
          className={`${
            filtered.length > 1 ? 'sticky top-0 min-h-screen' : ''
          } flex flex-col justify-center py-16 sm:py-20 container mx-auto px-4 sm:px-6`}
        >
          <SectionHeading
            title="Featured Projects"
            subtitle="Production-focused systems across computer vision, real-time ML, and full-stack web engineering."
          />

          {/* Filter Tabs, Skill Chip & Optional GitHub Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-8">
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

          {/* Concave 3D Carousel Project Cards */}
          {filtered.length > 0 && (
            <ConcaveCarousel
              aspect={2}
              size={0.53}
              curvature={1.15}
              distance={3.2}
              gap={10}
              radius={11}
              dim={0.3}
              autoDrift={0.22}
              getScrollProgress={filtered.length > 1 ? getScrollProgress : undefined}
              resetToken={`${activeTab}:${selectedSkill ?? ''}`}
              items={filtered.map((project, i) => ({
                key: project.slug,
                title: project.title,
                content: (
                  <ProjectCard
                    project={project}
                    index={i}
                    selectedSkill={selectedSkill}
                    onSelectSkill={onSelectSkill}
                    onOpenVideo={openVideo}
                  />
                ),
              }))}
            />
          )}
        </div>
      </div>

      {/* Pinned GitHub Repos Strip (hidden silently if API fails) */}
      {pinnedRepos.length > 0 && (
        <div className="container mx-auto px-4 sm:px-6 pb-20">
          <div className="pt-8 border-t border-border">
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
        </div>
      )}

      {/* Demo Video Modal */}
      <VideoModal
        isOpen={Boolean(activeVideo)}
        title={activeVideo?.title ?? ''}
        videoUrl={activeVideo?.url ?? null}
        onClose={() => setActiveVideo(null)}
      />
    </section>
  );
};

export default Projects;
