import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import VideoModal from './ui/VideoModal';
import StickyCardStack from './StickyCardStack';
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
  const resolvedVideoUrl = project.videoUrl ?? caseStudiesBySlug[project.slug]?.videoUrl ?? null;
  const normalizedSelected = selectedSkill ? normalizeTechName(selectedSkill) : null;
  const cardIndex = String(index + 1).padStart(2, '0');

  return (
    <GlassCard
      hover={false}
      className="group p-6 sm:p-8 bg-card/95 dark:bg-[#0e0c18]/95 border-border hover:border-purple-500/50 shadow-xl shadow-black/15 dark:shadow-black/50"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs font-bold text-muted-foreground">
            #{cardIndex}
          </span>
          <span className="px-3 py-1 text-[11px] font-bold bg-purple-600/90 text-white rounded-full uppercase tracking-wider">
            {project.category}
          </span>
        </div>
        {project.featured && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-purple-500/15 text-purple-700 dark:text-purple-200 border border-purple-500/30 rounded-full">
            <Sparkles size={10} /> Featured
          </span>
        )}
      </div>

      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-card-foreground mb-2.5 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
        {project.title}
      </h3>
      <p className="text-muted-foreground text-sm sm:text-base mb-5 leading-relaxed">
        {project.oneLiner}
      </p>

      {/* Metrics */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.metrics.map((metric) => (
          <span
            key={metric}
            className="text-xs font-mono px-2.5 py-1 bg-purple-500/10 border border-purple-500/25 text-purple-700 dark:text-purple-200 rounded-md"
          >
            {metric}
          </span>
        ))}
      </div>

      {/* Highlights */}
      {project.highlights && project.highlights.length > 0 && (
        <ul className="space-y-1.5 mb-5">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Clickable Stack Chips */}
      <div className="flex flex-wrap gap-1.5 mb-6">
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
              className={`text-[11px] font-mono px-2.5 py-0.5 rounded border transition-colors ${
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
      <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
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
    </GlassCard>
  );
};

const Projects: React.FC<ProjectsProps> = ({ selectedSkill = null, onSelectSkill }) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [publicRepos, setPublicRepos] = useState<number | null>(null);
  const [pinnedRepos, setPinnedRepos] = useState<RepoSummary[]>([]);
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

        {/* Sticky Stacked Project Cards (image-free) */}
        {filtered.length > 0 && (
          <StickyCardStack
            items={filtered.map((project, i) => ({
              key: project.slug,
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
    </section>
  );
};

export default Projects;
