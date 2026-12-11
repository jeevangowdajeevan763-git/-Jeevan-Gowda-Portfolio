import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyValue = async (type: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(type);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 border-t border-white/6 overflow-hidden"
    >
      {/* Subtle Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[880px] h-[420px] opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at bottom, rgba(239, 68, 68, 0.2) 0%, rgba(249, 115, 22, 0.08) 42%, rgba(56, 189, 248, 0.05) 70%, transparent 80%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-3xl"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-orange-400 uppercase mb-3">
            06. Get in Touch
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            Have an Idea? Let&apos;s Build Something.
          </h2>
          <p className="mt-4 text-base text-zinc-400 leading-relaxed">
            Open to collaborating on software engineering, AI &amp; ML projects, hackathons, and internship opportunities. Reach out directly via email, LinkedIn, GitHub, or the message form below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Direct Channels & Social Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-4">
              {/* Email Card */}
              <div className="rounded-2xl bg-[#0C0D12] border border-white/10 hover:border-[#EF4444]/45 p-5 transition-colors">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#08090D] border border-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-400">Email</p>
                      <a
                        href={`mailto:${PROFILE.contact.email}`}
                        className="text-sm font-medium text-white hover:text-orange-300 transition-colors truncate block"
                      >
                        {PROFILE.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('email', PROFILE.contact.email)}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg border border-white/10 hover:border-white/25 text-zinc-400 hover:text-white transition-colors shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Phone Card */}
              <div className="rounded-2xl bg-[#0C0D12] border border-white/10 hover:border-orange-400/45 p-5 transition-colors">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#08090D] border border-white/10 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-orange-400" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-400">Phone</p>
                      <a
                        href={PROFILE.contact.phoneHref}
                        className="font-mono-tabular text-sm font-medium text-white hover:text-orange-300 transition-colors"
                      >
                        {PROFILE.contact.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('phone', PROFILE.contact.phone)}
                    aria-label="Copy phone number"
                    className="p-2 rounded-lg border border-white/10 hover:border-white/25 text-zinc-400 hover:text-white transition-colors shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Social Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="group flex items-center justify-between px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#F97316] text-white text-sm font-semibold hover:brightness-110 transition-all shadow-[0_10px_30px_rgba(239,68,68,0.25)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send Email</span>
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#0C0D12] border border-white/12 hover:border-sky-400/50 text-zinc-100 text-sm font-medium transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-sky-400" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-sky-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#0C0D12] border border-white/12 hover:border-white/35 text-zinc-100 text-sm font-medium transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-zinc-200" aria-hidden="true" />
                  <span>GitHub Repositories</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl bg-[#0C0D12] border border-white/10 p-6 sm:p-8 flex flex-col justify-between"
          >
            {submitted ? (
              <div className="my-auto py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Message Prepared for {PROFILE.name}
                </h3>
                <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                  Click below to open your email app with your message pre-filled to{' '}
                  <span className="text-white font-medium">{PROFILE.contact.email}</span>, or send another note.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#DC2626] to-[#F97316] text-white text-sm font-semibold hover:brightness-110 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 rounded-lg border border-white/15 text-sm text-zinc-300 hover:text-white transition-colors"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Sharma"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#08090D] border border-white/10 focus:border-[#EF4444] focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#08090D] border border-white/10 focus:border-[#EF4444] focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your project idea, internship opportunity, or question..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#08090D] border border-white/10 focus:border-[#EF4444] focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-red-400 font-medium">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#F97316] text-white text-sm font-semibold hover:brightness-110 transition-all shadow-[0_0_28px_rgba(239,68,68,0.28)] whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                  <span className="text-xs text-zinc-500">
                    Direct email: {PROFILE.contact.email}
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
