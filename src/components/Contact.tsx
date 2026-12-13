import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { profile } from '../data/profile';
import { trackEvent } from '../lib/analytics';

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

const Contact: React.FC = () => {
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

    // Honeypot check: silently ignore bot submissions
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
    <section id="contact" className="py-24 bg-muted/20 dark:bg-white/[0.02] overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Let's build something together"
          subtitle={profile.availability}
          align="center"
        />

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          <div className="space-y-4 min-w-0">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-6 flex items-center justify-between gap-3">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl shrink-0">
                    <Mail className="text-purple-600 dark:text-purple-400" size={22} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-card-foreground font-medium truncate block hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 border border-border text-xs font-medium text-card-foreground transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
            >
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <GlassCard className="p-6 flex items-center gap-4">
                  <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl shrink-0">
                    <Linkedin className="text-purple-600 dark:text-purple-400" size={22} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      LinkedIn
                    </p>
                    <p className="text-card-foreground font-medium truncate">
                      Connect on LinkedIn
                    </p>
                  </div>
                </GlassCard>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <GlassCard className="p-6 flex items-center gap-4">
                  <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl shrink-0">
                    <Github className="text-purple-600 dark:text-purple-400" size={22} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      GitHub
                    </p>
                    <p className="text-card-foreground font-medium truncate">
                      github.com/Rohitsuryawanshi19
                    </p>
                  </div>
                </GlassCard>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24 }}
            >
              <GlassCard className="p-6 flex items-center gap-4" hover={false}>
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl shrink-0">
                  <MapPin className="text-blue-700 dark:text-blue-400" size={22} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                    Location
                  </p>
                  <p className="text-card-foreground font-medium truncate">
                    {profile.location}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 min-w-0"
          >
            <GlassCard className="p-8" hover={false}>
              {!isFormConfigured && (
                <div className="mb-6 p-4 rounded-xl border border-amber-500/35 bg-amber-500/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-sm text-amber-800 dark:text-amber-200">
                    Contact form endpoint is not configured yet. Please reach out via email directly.
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold hover:opacity-95 transition-opacity"
                  >
                    <Mail size={16} />
                    Email me directly
                  </a>
                </div>
              )}

              <form
                className="grid md:grid-cols-2 gap-6"
                onSubmit={handleSubmit(onSubmit)}
                noValidate
              >
                {/* Hidden honeypot field for spam bots */}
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
                    className="text-sm font-medium text-card-foreground ml-1 block"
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
                    className="w-full bg-background/80 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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
                    className="text-sm font-medium text-card-foreground ml-1 block"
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
                    className="w-full bg-background/80 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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
                      className="text-sm font-medium text-card-foreground"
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
                    className="w-full bg-background/80 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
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

                <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={isFormDisabled}
                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 hover:opacity-95 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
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
                  </button>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
