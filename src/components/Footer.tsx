import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, FileText, Github, Linkedin, Mail, MapPin, Twitter } from 'lucide-react';
import BrandLogo from './ui/BrandLogo';
import GlassIcons, { type GlassIconsItem } from './GlassIcons';
import StarBorder from './StarBorder';
import { profile, type SocialLink } from '../data/profile';
import { useTheme } from '../context/useTheme';

const footerNav = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Leadership', href: '#leadership' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const socialIconMap: Record<SocialLink['label'], React.ElementType> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: Twitter,
  Email: Mail,
};

const socialColorMap: Record<SocialLink['label'], string> = {
  GitHub: 'graphite',
  LinkedIn: 'blue',
  X: 'indigo',
  Email: 'purple',
};

const Footer: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialGlassItems: GlassIconsItem[] = profile.socials.map((social) => {
    const Icon = socialIconMap[social.label];
    return {
      icon: <Icon />,
      color: socialColorMap[social.label],
      label: social.label,
      href: social.href,
      target: social.label === 'Email' ? undefined : '_blank',
    };
  });

  return (
    <footer className="no-print relative overflow-x-clip pt-12 pb-8 bg-transparent">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full -z-10"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(10, 9, 16, 0.25) 0%, rgba(7, 6, 12, 0.78) 100%)'
            : 'linear-gradient(180deg, rgba(248, 247, 253, 0.35) 0%, rgba(244, 243, 251, 0.78) 100%)',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid gap-8 md:grid-cols-12 items-center pb-8">
          <div className="md:col-span-4 flex flex-col items-center md:items-start gap-2.5 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <a
                href="#home"
                aria-label="Back to top"
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-lg"
              >
                <BrandLogo size="sm" />
              </a>
              {profile.openToWork && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-600 dark:text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Open to Work
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground font-mono">
              {profile.headline} · VIT Bhopal &apos;27
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="md:col-span-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground"
          >
            {footerNav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="hover:text-foreground transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="md:col-span-4 flex flex-wrap items-center justify-center md:justify-end gap-3.5">
            <div className="flex items-center">
              <GlassIcons
                items={socialGlassItems}
                size={40}
                gap={14}
                columns={4}
                roundness={1}
                refraction={0.8}
                bevel={0.6}
                dispersion={0}
                frost={0.2}
                shine={0.85}
                tint={isDark ? '#dfdfdf' : '#ffffff'}
                tintOpacity={0.2}
                iconColor={isDark ? '#ffffff' : '#18181b'}
                plate="circle"
                tilt={30}
                spread={0.12}
                hover="press"
                parallax={1}
                labels="hover"
                intro={false}
                theme={isDark ? 'dark' : 'light'}
              />
            </div>

            <Link to="/resume" className="inline-flex">
              <StarBorder
                as="span"
                color={isDark ? '#ffffff' : '#7e22ce'}
                trailColor={isDark ? '#c084fc' : '#2563eb'}
                duration={4}
                direction="clockwise"
                stars={1}
                trailLength={0.3}
                thickness={1}
                radius={999}
                glow={0.55}
                hover="lap"
                sparkle={false}
                clickPulse
                theme={isDark ? 'dark' : 'light'}
                backgroundColor={isDark ? '#12101c' : '#ffffff'}
                textColor={isDark ? '#fafafa' : '#18181b'}
                className="px-4 py-2 text-xs font-mono font-semibold"
              >
                <FileText size={14} />
                Resume
              </StarBorder>
            </Link>

            <StarBorder
              as="button"
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              title="Back to top"
              color={isDark ? '#c084fc' : '#7e22ce'}
              trailColor={isDark ? '#60a5fa' : '#2563eb'}
              duration={3.5}
              direction="clockwise"
              stars={1}
              trailLength={0.35}
              thickness={1}
              radius={999}
              glow={0.65}
              hover="lap"
              sparkle={false}
              clickPulse
              theme={isDark ? 'dark' : 'light'}
              backgroundColor={isDark ? '#1a102b' : '#18181b'}
              textColor="#fafafa"
              className="!p-0 w-10 h-10 shrink-0"
            >
              <ArrowUp size={17} />
            </StarBorder>
          </div>
        </div>

        <div className="pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with precision and intelligence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 font-mono">
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-foreground transition-colors"
            >
              {profile.email}
            </a>
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} className="text-purple-500" />
              {profile.location}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
