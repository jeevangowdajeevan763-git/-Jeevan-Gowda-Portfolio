import { motion } from 'motion/react';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 border-t border-white/6"
    >
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Education Block */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12"
          >
            <p className="font-mono text-xs tracking-[0.22em] text-[#00E5FF] uppercase mb-3">
              04. Academic Journey
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Education
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {EDUCATION.map((item, idx) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-gradient-to-br from-[#0A0E1B] to-[#070912] border border-white/10 hover:border-[#8B5CF6]/55 p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#050812] border border-white/10 flex items-center justify-center shrink-0">
                      {idx === 0 ? (
                        <GraduationCap className="w-5 h-5 text-[#8B5CF6]" aria-hidden="true" />
                      ) : (
                        <BookOpen className="w-5 h-5 text-[#00E5FF]" aria-hidden="true" />
                      )}
                    </div>
                    <span className="text-xs font-medium text-[#00E5FF] text-right">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-zinc-300">{item.institution}</p>
                  <p className="mt-4 text-sm text-zinc-400 leading-relaxed">{item.details}</p>
                </div>

                {/* Tabular Academic Performance Strip */}
                <div className="mt-6 pt-5 border-t border-white/8 grid grid-cols-2 gap-4">
                  {item.highlights.map((h) => (
                    <div key={h.label} className="p-3.5 rounded-xl bg-[#050812] border border-white/8">
                      <p className="text-xs text-zinc-400">{h.label}</p>
                      <p className="mt-1 font-mono-tabular text-2xl font-bold text-white">
                        {h.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Block */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10"
          >
            <p className="font-mono text-xs tracking-[0.22em] text-[#A78BFA] uppercase mb-3">
              05. Verified Credentials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Certifications
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl bg-gradient-to-br from-[#0A0E1B] to-[#070912] border border-white/10 hover:border-[#00E5FF]/50 p-6 flex flex-col justify-between transition-colors duration-200 hover:shadow-[0_16px_40px_rgba(0,229,255,0.1)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#050812] border border-white/10 group-hover:border-[#00E5FF]/45 flex items-center justify-center transition-colors">
                      <Award className="w-5 h-5 text-[#00E5FF]" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#60A5FA]">
                      {cert.issuer}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">{cert.focus}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between text-xs text-zinc-500">
                  <span>Issued by {cert.issuer}</span>
                  <span className="text-zinc-300 font-medium">Completed</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
