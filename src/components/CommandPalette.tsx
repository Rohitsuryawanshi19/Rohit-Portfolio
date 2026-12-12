import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  Copy,
  Download,
  FileText,
  FolderGit2,
  Hash,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { caseStudiesBySlug } from '../data/caseStudies';
import { useTheme } from '../context/useTheme';
import { trackEvent } from '../lib/analytics';

interface CommandItem {
  id: string;
  label: string;
  group: 'Actions' | 'Sections' | 'Projects';
  hint?: string;
  icon: React.ElementType;
  action: () => void;
}

export const OPEN_COMMAND_PALETTE_EVENT = 'open-command-palette';

const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setActiveIndex(0);
    window.requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  }, []);

  const open = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
    setQuery('');
    setActiveIndex(0);
  }, []);

  const jumpToSection = useCallback(
    (sectionId: string) => {
      close();
      if (location.pathname !== '/') {
        navigate(`/#${sectionId}`);
        return;
      }
      window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      });
    },
    [close, location.pathname, navigate]
  );

  const commands = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: 'copy-email',
        label: 'Copy email',
        hint: profile.email,
        group: 'Actions',
        icon: Copy,
        action: async () => {
          close();
          try {
            await navigator.clipboard.writeText(profile.email);
            toast.success('Email copied to clipboard');
          } catch {
            toast.error(`Email: ${profile.email}`);
          }
        },
      },
      {
        id: 'download-resume',
        label: 'Download resume',
        hint: profile.resumeDownloadName,
        group: 'Actions',
        icon: Download,
        action: () => {
          close();
          trackEvent('resume_download', { location: 'command_palette' });
          const link = document.createElement('a');
          link.href = profile.resumePath;
          link.download = profile.resumeDownloadName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        },
      },
      {
        id: 'view-resume',
        label: 'Open /resume page',
        hint: 'Embedded PDF + Print view',
        group: 'Actions',
        icon: FileText,
        action: () => {
          close();
          navigate('/resume');
        },
      },
      {
        id: 'toggle-theme',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`,
        hint: `Current: ${theme}`,
        group: 'Actions',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          toggleTheme();
          close();
        },
      },
    ];

    const sections: CommandItem[] = [
      { id: 'sec-home', label: 'Home', group: 'Sections', icon: Hash, action: () => jumpToSection('home') },
      { id: 'sec-about', label: 'About', group: 'Sections', icon: Hash, action: () => jumpToSection('about') },
      { id: 'sec-skills', label: 'Skills', group: 'Sections', icon: Hash, action: () => jumpToSection('skills') },
      { id: 'sec-projects', label: 'Projects', group: 'Sections', icon: Hash, action: () => jumpToSection('projects') },
      { id: 'sec-experience', label: 'Experience', group: 'Sections', icon: Hash, action: () => jumpToSection('experience') },
      { id: 'sec-leadership', label: 'Leadership & Hackathons', group: 'Sections', icon: Hash, action: () => jumpToSection('leadership') },
      { id: 'sec-education', label: 'Education', group: 'Sections', icon: Hash, action: () => jumpToSection('education') },
      { id: 'sec-certifications', label: 'Certifications', group: 'Sections', icon: Hash, action: () => jumpToSection('certifications') },
      { id: 'sec-contact', label: 'Contact', group: 'Sections', icon: Hash, action: () => jumpToSection('contact') },
    ];

    const projectItems: CommandItem[] = projects.map((proj) => ({
      id: `proj-${proj.slug}`,
      label: proj.title,
      hint: caseStudiesBySlug[proj.slug] ? 'Case study' : 'GitHub',
      group: 'Projects',
      icon: FolderGit2,
      action: () => {
        close();
        if (caseStudiesBySlug[proj.slug]) {
          trackEvent('project_click', { slug: proj.slug, target: 'command_palette' });
          navigate(`/projects/${proj.slug}`);
        } else {
          jumpToSection('projects');
        }
      },
    }));

    return [...actions, ...sections, ...projectItems];
  }, [close, jumpToSection, navigate, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          close();
        } else {
          open();
        }
      }
    };

    const onCustomOpen = () => open();

    window.addEventListener('keydown', onGlobalKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onGlobalKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onCustomOpen);
    };
  }, [isOpen, open, close]);

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 15);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowDown' && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp' && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, filtered, activeIndex, close]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="no-print fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
      onClick={close}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-border bg-card text-card-foreground shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search size={17} className="text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command, section, or project..."
            aria-label="Search commands, sections, and projects"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close command palette"
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <ul
          role="listbox"
          aria-label="Command results"
          className="max-h-[55vh] overflow-y-auto p-2 space-y-1"
        >
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-muted-foreground">
              No matching commands found.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const selected = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={item.action}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors ${
                      selected
                        ? 'bg-purple-500/15 text-purple-700 dark:text-purple-200'
                        : 'text-card-foreground hover:bg-muted/60'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon size={16} className="shrink-0 text-purple-600 dark:text-purple-400" />
                      <span className="font-medium truncate">{item.label}</span>
                    </span>
                    <span className="flex items-center gap-2 shrink-0 text-[11px] font-mono text-muted-foreground">
                      {item.hint && <span className="hidden sm:inline">{item.hint}</span>}
                      <span className="px-1.5 py-0.5 rounded bg-muted/80 border border-border">
                        {item.group}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="px-4 py-2 border-t border-border bg-muted/30 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
          <span>↑↓ Navigate · ↵ Run</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
