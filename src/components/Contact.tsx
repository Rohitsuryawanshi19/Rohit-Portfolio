import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import StarBorder from './StarBorder';
import { profile } from '../data/profile';
import { trackEvent } from '../lib/analytics';
import { useTheme } from '../context/useTheme';

const COOLDOWN_SECONDS = 30;
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be 100 characters or fewer'),
  email: z.string().trim().email('Please enter a valid email address'),
  message: z
    .string()
    .trim()
    .min(20, 'Message must be at least 20 characters')
    .max(1000, 'Message must be 1000 characters or fewer'),
  botcheck: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

function buildSubmissionRequest(
  rawEndpoint: string,
  values: Omit<ContactFormValues, 'botcheck'>
): { url: string; body: Record<string, string> } {
  const subject = `Portfolio inquiry from ${values.name}`;

  if (/^https?:\/\//i.test(rawEndpoint)) {
    if (rawEndpoint.includes('web3forms.com')) {
      try {
        const parsed = new URL(rawEndpoint);
        const keyFromQuery = parsed.searchParams.get('access_key') ?? '';
        return {
          url: `${parsed.origin}${parsed.pathname}`,
          body: {
            ...(keyFromQuery ? { access_key: keyFromQuery } : {}),
            name: values.name,
            email: values.email,
            message: values.message,
            subject,
          },
        };
      } catch {
        // Fallback to posting rawEndpoint directly
      }
    }

    return {
      url: rawEndpoint,
      body: {
        name: values.name,
        email: values.email,
        message: values.message,
        _subject: subject,
      },
    };
  }

  return {
    url: WEB3FORMS_URL,
    body: {
      access_key: rawEndpoint,
      name: values.name,
      email: values.email,
      message: values.message,
      subject,
    },
  };
}

interface GlassBadgeProps {
  icon: React.ReactNode;
  gradient: string;
  glow: string;
  isHovered: boolean;
  isDark: boolean;
}

const GlassDetailIcon: React.FC<GlassBadgeProps> = ({
  icon,
  gradient,
  glow,
  isHovered,
  isDark,
}) => (
  <div className="relative w-12 h-12 shrink-0 select-none" aria-hidden="true">
    <span
      className="absolute inset-0 rounded-[14px] transition-transform duration-300 ease-out"
      style={{
        background: gradient,
        boxShadow: isHovered ? `0 8px 22px -4px ${glow}` : `0 4px 12px -4px ${glow}`,
        transform: isHovered
          ? 'rotate(14deg) translate3d(3px, -2px, 0) scale(1.04)'
          : 'rotate(8deg) translate3d(2px, -1px, 0)',
      }}
    />
    <span
      className="relative z-10 flex h-full w-full items-center justify-center rounded-[14px] border backdrop-blur-md transition-transform duration-300 ease-out text-white"
      style={{
        background: isDark
          ? 'linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 100%)'
          : 'linear-gradient(145deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.22) 100%)',
        borderColor: isDark ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.65)',
        boxShadow:
          'inset 0 1px 1px rgba(255,255,255,0.35), 0 4px 12px rgba(0,0,0,0.22)',
        transform: isHovered ? 'translate3d(-1px, -2px, 0)' : 'translate3d(0, 0, 0)',
      }}
    >
      <span className={isDark ? 'text-white drop-shadow-sm' : 'text-zinc-900 drop-shadow-sm'}>
        {icon}
      </span>
    </span>
  </div>
);

interface ContactDetailCardProps {
  label: string;
  value: string;
  sublabel?: string;
  href?: string;
  external?: boolean;
  icon: React.ReactNode;
  gradient: string;
  glow: string;
  accentColor: string;
  delay: number;
  isDark: boolean;
  reduceMotion: boolean;
  action?: React.ReactNode;
}

const ContactDetailCard: React.FC<ContactDetailCardProps> = ({
  label,
  value,
  sublabel,
  href,
  external = false,
  icon,
  gradient,
  glow,
  accentColor,
  delay,
  isDark,
  reduceMotion,
  action,
}) => {
  const [hovered, setHovered] = useState(false);
  const canAnimate = !reduceMotion;
  const isLifted = canAnimate && hovered;

  const cardBackground = isDark
    ? isLifted
      ? 'linear-gradient(145deg, rgba(32, 26, 48, 0.94) 0%, rgba(15, 13, 24, 0.94) 100%)'
      : 'linear-gradient(145deg, rgba(22, 19, 34, 0.88) 0%, rgba(12, 11, 18, 0.88) 100%)'
    : isLifted
      ? 'linear-gradient(145deg, #ffffff 0%, #f5f3ff 100%)'
      : 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 247, 253, 0.95) 100%)';

  const shimmerGradient = isDark
    ? 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.03) 30%, rgba(168,85,247,0.2) 50%, rgba(96,165,250,0.12) 70%, transparent 100%)'
    : 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 30%, rgba(126,34,206,0.12) 50%, rgba(37,99,235,0.08) 70%, transparent 100%)';

  const inner = (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: cardBackground,
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: isLifted
          ? accentColor
          : isDark
            ? 'rgba(255, 255, 255, 0.08)'
            : 'rgba(24, 24, 27, 0.1)',
        transform: isLifted ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: isLifted
          ? isDark
            ? `0 12px 28px -8px ${glow}`
            : `0 12px 28px -8px ${glow}`
          : '0 0 0 rgba(0, 0, 0, 0)',
        transition: canAnimate
          ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms ease, background 350ms ease, border-color 350ms ease'
          : 'none',
      }}
      className="relative isolate overflow-hidden rounded-2xl p-5 sm:p-6 backdrop-blur-md flex items-center justify-between gap-3.5"
    >
      {canAnimate && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-25%',
            left: '-20%',
            width: '45%',
            height: '150%',
            zIndex: 1,
            pointerEvents: 'none',
            background: shimmerGradient,
            opacity: hovered ? 1 : 0,
            transform: hovered
              ? 'translateX(280%) skewX(-18deg)'
              : 'translateX(-120%) skewX(-18deg)',
            transition:
              'transform 850ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease',
          }}
        />
      )}

      <div className="relative z-[2] flex items-center gap-4 min-w-0 flex-1">
        <GlassDetailIcon
          icon={icon}
          gradient={gradient}
          glow={glow}
          isHovered={isLifted}
          isDark={isDark}
        />

        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-mono font-semibold text-muted-foreground uppercase tracking-[0.14em] mb-0.5">
            {label}
          </p>
          {href && !action ? (
            <p className="text-sm sm:text-[15px] font-semibold text-card-foreground break-all sm:break-words group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
              {value}
            </p>
          ) : href ? (
            <a
              href={href}
              className="text-sm sm:text-[15px] font-semibold text-card-foreground break-all hover:text-purple-600 dark:hover:text-purple-300 transition-colors block"
            >
              {value}
            </a>
          ) : (
            <p className="text-sm sm:text-[15px] font-semibold text-card-foreground">
              {value}
            </p>
          )}
          {sublabel && (
            <p className="text-xs text-muted-foreground mt-0.5">{sublabel}</p>
          )}
        </div>
      </div>

      <div className="relative z-[2] shrink-0 flex items-center">
        {action ??
          (href && (
            <span
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                isLifted
                  ? 'border-purple-400/50 bg-purple-500/15 text-purple-400 translate-x-0.5 -translate-y-0.5'
                  : 'border-border/70 bg-foreground/[0.03] text-muted-foreground'
              }`}
            >
              <ArrowUpRight size={15} />
            </span>
          ))}
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.45 }}
    >
      {href && !action ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-2xl"
        >
          {inner}
        </a>
      ) : (
        inner
      )}
    </motion.div>
  );
};

const Contact: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const reduceMotion = useReducedMotion() ?? false;

  const rawEndpoint = (import.meta.env.VITE_FORM_ENDPOINT ?? '').trim();
  const isFormConfigured = rawEndpoint.length > 0;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
      botcheck: '',
    },
  });

  const messageValue = watch('message') ?? '';

  useEffect(() => {
    if (cooldownSeconds <= 0) return;

    const timer = window.setInterval(() => {
      setCooldownSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      toast.success('Email copied to clipboard');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error(`Could not copy automatically. Email: ${profile.email}`);
    }
  };

  const onSubmit = async (data: ContactFormValues) => {
    if (!isFormConfigured || cooldownSeconds > 0) return;

    if (data.botcheck && data.botcheck.trim().length > 0) {
      reset();
      return;
    }

    try {
      const { url, body } = buildSubmissionRequest(rawEndpoint, {
        name: data.name,
        email: data.email,
        message: data.message,
      });

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(body),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        error?: string;
      } | null;

      if (!response.ok || (result && result.success === false)) {
        throw new Error(result?.message || result?.error || 'Submission failed');
      }

      trackEvent('contact_submit');
      toast.success('Message sent successfully! I will reply soon.');
      reset();
      setCooldownSeconds(COOLDOWN_SECONDS);
    } catch (error) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Failed to send message';
      toast.error(`${message}. You can email me directly at ${profile.email}.`);
    }
  };

  const isFormDisabled = !isFormConfigured || isSubmitting || cooldownSeconds > 0;

  return (
    <section id="contact" className="py-24 bg-transparent overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Let's build something together"
          subtitle={profile.availability}
          align="center"
        />

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 min-w-0">
            <ContactDetailCard
              label="Email"
              value={profile.email}
              sublabel="Direct inbox — replies within 24h"
              href={`mailto:${profile.email}`}
              icon={<Mail size={20} />}
              gradient="linear-gradient(135deg, hsl(276, 84%, 64%), hsl(262, 68%, 48%))"
              glow="rgba(168, 85, 247, 0.35)"
              accentColor={isDark ? 'rgba(168, 85, 247, 0.45)' : 'rgba(126, 34, 206, 0.35)'}
              delay={0}
              isDark={isDark}
              reduceMotion={reduceMotion}
              action={
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono font-medium transition-all ${
                    copiedEmail
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500 dark:text-emerald-300'
                      : 'bg-foreground/[0.05] hover:bg-purple-500/15 border-border hover:border-purple-500/40 text-card-foreground'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              }
            />

            <ContactDetailCard
              label="LinkedIn"
              value="Connect on LinkedIn"
              sublabel="Experience, endorsements & DMs"
              href={profile.linkedin}
              external
              icon={<Linkedin size={20} />}
              gradient="linear-gradient(135deg, hsl(214, 95%, 60%), hsl(226, 80%, 48%))"
              glow="rgba(59, 130, 246, 0.35)"
              accentColor={isDark ? 'rgba(96, 165, 250, 0.45)' : 'rgba(37, 99, 235, 0.35)'}
              delay={0.07}
              isDark={isDark}
              reduceMotion={reduceMotion}
            />

            <ContactDetailCard
              label="GitHub"
              value="github.com/Rohitsuryawanshi19"
              sublabel="Open-source repos & ML pipelines"
              href={profile.github}
              external
              icon={<Github size={20} />}
              gradient="linear-gradient(135deg, hsl(245, 70%, 60%), hsl(258, 52%, 38%))"
              glow="rgba(129, 140, 248, 0.32)"
              accentColor={isDark ? 'rgba(129, 140, 248, 0.45)' : 'rgba(79, 70, 229, 0.35)'}
              delay={0.14}
              isDark={isDark}
              reduceMotion={reduceMotion}
            />

            <ContactDetailCard
              label="Location & Availability"
              value={profile.location}
              sublabel="B.Tech CSE '27 · VIT Bhopal, India"
              icon={<MapPin size={20} />}
              gradient="linear-gradient(135deg, hsl(160, 74%, 46%), hsl(188, 82%, 38%))"
              glow="rgba(16, 185, 129, 0.32)"
              accentColor={isDark ? 'rgba(52, 211, 153, 0.4)' : 'rgba(5, 150, 105, 0.3)'}
              delay={0.21}
              isDark={isDark}
              reduceMotion={reduceMotion}
              action={
                profile.openToWork ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-600 dark:text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Active
                  </span>
                ) : undefined
              }
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 min-w-0 flex"
          >
            <div
              className="relative isolate w-full rounded-2xl border p-6 sm:p-8 backdrop-blur-md overflow-hidden flex flex-col justify-between"
              style={{
                background: isDark
                  ? 'linear-gradient(145deg, rgba(22, 19, 34, 0.9) 0%, rgba(12, 11, 18, 0.9) 100%)'
                  : 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 247, 253, 0.95) 100%)',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.09)' : 'rgba(24, 24, 27, 0.1)',
                boxShadow: isDark
                  ? '0 20px 50px -24px rgba(139, 92, 246, 0.25)'
                  : '0 14px 36px -14px rgba(126, 34, 206, 0.12)',
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-30"
                style={{
                  background:
                    'radial-gradient(circle, rgba(168,85,247,0.45) 0%, rgba(59,130,246,0.2) 50%, transparent 75%)',
                }}
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-border/70">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-500 dark:text-purple-300">
                    <Sparkles size={16} />
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-card-foreground leading-tight">
                      Send a Message
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono">
                      Roles, collaborations & project inquiries
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-xs font-mono text-purple-700 dark:text-purple-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  2027 Grad
                </span>
              </div>

              {!isFormConfigured && (
                <div className="relative z-10 mb-6 p-4 rounded-xl border border-amber-500/35 bg-amber-500/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-sm text-amber-800 dark:text-amber-200">
                    Contact form endpoint is not configured yet. Please reach out via email directly.
                  </p>
                  <StarBorder
                    as="a"
                    href={`mailto:${profile.email}`}
                    color="#c084fc"
                    trailColor="#60a5fa"
                    duration={4}
                    direction="clockwise"
                    stars={1}
                    trailLength={0.3}
                    thickness={1}
                    radius={10}
                    glow={0.5}
                    hover="lap"
                    sparkle={false}
                    clickPulse
                    theme={isDark ? 'dark' : 'light'}
                    backgroundColor={isDark ? '#1a102b' : '#18181b'}
                    textColor="#fafafa"
                    className="shrink-0 text-xs font-semibold px-4 py-2"
                  >
                    <Mail size={15} />
                    Email me directly
                  </StarBorder>
                </div>
              )}

              <form
                className="relative z-10 grid md:grid-cols-2 gap-5"
                onSubmit={handleSubmit(onSubmit)}
                noValidate
              >
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-botcheck">Leave this field empty</label>
                  <input
                    id="contact-botcheck"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register('botcheck')}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-mono uppercase tracking-wider text-muted-foreground ml-1 block"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your Name"
                    disabled={!isFormConfigured || isSubmitting}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full bg-background/70 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    {...register('name')}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="text-xs text-red-600 dark:text-red-400 ml-1"
                    >
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-mono uppercase tracking-wider text-muted-foreground ml-1 block"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    disabled={!isFormConfigured || isSubmitting}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full bg-background/70 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    {...register('email')}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="text-xs text-red-600 dark:text-red-400 ml-1"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2 space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
                    >
                      Message
                    </label>
                    <span className="text-xs font-mono text-muted-foreground">
                      {messageValue.length}/1000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me about the role, project, or opportunity (minimum 20 characters)..."
                    disabled={!isFormConfigured || isSubmitting}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className="w-full bg-background/70 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/25 transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                    {...register('message')}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="text-xs text-red-600 dark:text-red-400 ml-1"
                    >
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2 pt-1">
                  <StarBorder
                    as="button"
                    type="submit"
                    disabled={isFormDisabled}
                    color={isDark ? '#c084fc' : '#7e22ce'}
                    trailColor={isDark ? '#60a5fa' : '#2563eb'}
                    duration={4}
                    direction="clockwise"
                    stars={1}
                    trailLength={0.35}
                    thickness={1}
                    radius={12}
                    glow={0.65}
                    hover="lap"
                    sparkle={false}
                    clickPulse
                    theme={isDark ? 'dark' : 'light'}
                    backgroundColor={isDark ? '#1a102b' : '#18181b'}
                    textColor="#fafafa"
                    className="w-full py-4 font-bold text-sm sm:text-base"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : cooldownSeconds > 0 ? (
                      <span>Please wait {cooldownSeconds}s before sending again</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={18} />
                      </>
                    )}
                  </StarBorder>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
