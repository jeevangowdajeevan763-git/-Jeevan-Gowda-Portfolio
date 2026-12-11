import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Download, Printer, X } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function generateResumeHtml(): string {
  const programming = SKILLS.filter((s) => s.category === 'Programming')
    .map((s) => s.name)
    .join(', ');
  const web = SKILLS.filter((s) => s.category === 'Web Development')
    .map((s) => s.name)
    .join(', ');
  const dbTools = SKILLS.filter((s) => s.category === 'Database & Tools')
    .map((s) => s.name)
    .join(', ');
  const interests = SKILLS.filter((s) => s.category === 'Additional Interests')
    .map((s) => s.name)
    .join(', ');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Jeevan Gowda — Resume</title>
<style>
  body { font-family: system-ui, -apple-system, Segoe UI, sans-serif; color: #111827; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.5; }
  h1 { font-size: 28px; margin: 0 0 4px; }
  .meta { color: #4b5563; font-size: 13px; margin-bottom: 20px; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #d1d5db; padding-bottom: 4px; margin-top: 22px; color: #b91c1c; }
  .item { margin-bottom: 12px; }
  .item-title { font-weight: 700; font-size: 15px; }
  .sub { font-size: 13px; color: #4b5563; }
  ul { margin: 6px 0 0 18px; padding: 0; font-size: 14px; }
</style>
</head>
<body>
  <h1>${PROFILE.name}</h1>
  <div class="meta">
    ${PROFILE.heroRoles.join(' · ')}<br/>
    Email: ${PROFILE.contact.email} · Phone: ${PROFILE.contact.phone} · GitHub: ${PROFILE.contact.github} · LinkedIn: ${PROFILE.contact.linkedin}
  </div>

  <h2>Summary</h2>
  <p>${PROFILE.aboutParagraphs.join(' ')}</p>

  <h2>Education</h2>
  ${EDUCATION.map(
    (e) => `<div class="item">
      <div class="item-title">${e.degree}</div>
      <div class="sub">${e.institution} · ${e.period}</div>
      <div class="sub">${e.highlights.map((h) => `${h.label}: ${h.value}`).join(' · ')}</div>
    </div>`
  ).join('')}

  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Programming:</strong> ${programming}</li>
    <li><strong>Web Development:</strong> ${web}</li>
    <li><strong>Database & Tools:</strong> ${dbTools}</li>
    <li><strong>Additional Interests:</strong> ${interests}</li>
  </ul>

  <h2>Featured Projects</h2>
  ${PROJECTS.map(
    (p) => `<div class="item">
      <div class="item-title">${p.title} — ${p.tagline}${p.isTeamProject ? ' (Team Project)' : ''}</div>
      <div class="sub">Technologies: ${p.technologies.join(', ')}</div>
      <p style="margin:4px 0 0; font-size:14px;">${p.description}${
      p.isTeamProject
        ? ' Role: Worked on campus network data, data structures/types, distance calculation utilities, and campus map-related components.'
        : ''
    }</p>
    </div>`
  ).join('')}

  <h2>Certifications</h2>
  <ul>
    ${CERTIFICATIONS.map((c) => `<li><strong>${c.title}</strong> — ${c.issuer}</li>`).join('')}
  </ul>
</body>
</html>`;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = () => {
    const html = generateResumeHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Jeevan_Gowda_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const html = generateResumeHtml();
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(html);
      doc.close();
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    }
    window.setTimeout(() => {
      if (iframe.parentNode) document.body.removeChild(iframe);
    }, 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/82 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl my-auto rounded-2xl bg-[#0C0D12] border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden max-h-[88vh] flex flex-col"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/10 bg-[#090A0F]">
          <h3 id="resume-modal-title" className="font-display text-base font-semibold text-white">
            Jeevan Gowda — Resume Preview
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#DC2626] to-[#F97316] text-white text-xs font-semibold hover:brightness-110 transition-all whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 text-zinc-200 hover:text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-zinc-300">
          <div className="border-b border-white/10 pb-5 flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#EF4444]/50 shrink-0 bg-[#08090D]">
              <img
                src={PROFILE.portraitImage}
                alt="Jeevan Gowda"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div>
              <h4 className="font-display text-2xl font-bold text-white">{PROFILE.name}</h4>
              <p className="mt-1 text-orange-400 text-xs font-medium">
                {PROFILE.heroRoles.join(' · ')}
              </p>
              <p className="mt-1.5 text-xs text-zinc-400">
                {PROFILE.contact.email} · {PROFILE.contact.phone} · REVA University
              </p>
            </div>
          </div>

          <div>
            <h5 className="font-mono text-xs uppercase tracking-wider text-orange-400 mb-2">
              Summary
            </h5>
            <p className="leading-relaxed">{PROFILE.aboutParagraphs.join(' ')}</p>
          </div>

          <div>
            <h5 className="font-mono text-xs uppercase tracking-wider text-orange-400 mb-2">
              Education
            </h5>
            <div className="space-y-3">
              {EDUCATION.map((e) => (
                <div key={e.institution} className="p-4 rounded-xl bg-[#08090D] border border-white/8">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-semibold text-white">{e.degree}</span>
                    <span className="text-xs text-zinc-400">{e.period}</span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-0.5">{e.institution}</p>
                  <p className="text-xs text-zinc-200 mt-2 font-mono-tabular">
                    {e.highlights.map((h) => `${h.label}: ${h.value}`).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-mono text-xs uppercase tracking-wider text-orange-400 mb-2">
              Projects
            </h5>
            <ul className="space-y-2.5">
              {PROJECTS.map((p) => (
                <li key={p.id} className="p-3.5 rounded-xl bg-[#08090D] border border-white/8">
                  <div className="font-semibold text-white">
                    {p.title}
                    {p.isTeamProject ? ' (Team Project)' : ''}
                  </div>
                  <p className="text-xs text-zinc-400 mt-0.5">{p.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-mono text-xs uppercase tracking-wider text-orange-400 mb-2">
              Certifications
            </h5>
            <ul className="space-y-1.5 text-zinc-200">
              {CERTIFICATIONS.map((c) => (
                <li key={c.id}>
                  • {c.title} — <span className="text-zinc-400">{c.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
