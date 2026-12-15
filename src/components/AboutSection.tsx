import { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Layers, Sparkles } from 'lucide-react';
import { ABOUT_METRICS, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  const [selectedMetricId, setSelectedMetricId] = useState(ABOUT_METRICS[0].id);
  const activeMetric =
    ABOUT_METRICS.find((m) => m.id === selectedMetricId) || ABOUT_METRICS[0];

  return (
    <section id="about" className="relative z-10 py-24 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-[#00E5FF] uppercase mb-3">
            01. About Me
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            {PROFILE.aboutHeading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            {PROFILE.aboutParagraphs.map((para, idx) => (
              <p
                key={idx}
                className={`leading-relaxed ${
                  idx === 0
                    ? 'text-lg sm:text-xl text-zinc-100 font-medium'
                    : 'text-base text-zinc-400'
                }`}
              >
                {para}
              </p>
            ))}

            {/* Focus Pillars */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10">
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#0A0E1B] to-[#070912] border border-white/10 hover:border-[#8B5CF6]/45 transition-colors">
                <Cpu className="w-5 h-5 text-[#8B5CF6] mb-2.5" aria-hidden="true" />
                <h3 className="font-display text-sm font-semibold text-white">AI &amp; ML Focus</h3>
                <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                  Applied OCR, NLP, and edge gesture recognition.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#0A0E1B] to-[#070912] border border-white/10 hover:border-[#00E5FF]/45 transition-colors">
                <Layers className="w-5 h-5 text-[#00E5FF] mb-2.5" aria-hidden="true" />
                <h3 className="font-display text-sm font-semibold text-white">Full-Stack Craft</h3>
                <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                  Structured data, relational stores, and responsive UI.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#0A0E1B] to-[#070912] border border-white/10 hover:border-[#60A5FA]/45 transition-colors">
                <Sparkles className="w-5 h-5 text-[#60A5FA] mb-2.5" aria-hidden="true" />
                <h3 className="font-display text-sm font-semibold text-white">Real Impact</h3>
                <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                  Accessible tools designed around everyday user needs.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Developer Graphic + Interactive Factual Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            {/* Developer Architecture Visual Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#0A0E1C] to-[#070912] border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/8">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl overflow-hidden border border-[#8B5CF6]/55 shrink-0 bg-[#050812]">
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
                    <span className="font-display text-sm font-semibold text-white block">
                      Academic &amp; Build Snapshot
                    </span>
                    <span className="text-xs text-zinc-400">
                      REVA University · Batch 2029
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Metric Selectors */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {ABOUT_METRICS.map((metric) => {
                  const active = metric.id === selectedMetricId;
                  return (
                    <button
                      key={metric.id}
                      type="button"
                      onClick={() => setSelectedMetricId(metric.id)}
                      className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] ${
                        active
                          ? 'bg-gradient-to-br from-[#8B5CF6]/20 to-[#00E5FF]/14 border-[#00E5FF]/55 shadow-[0_0_24px_rgba(0,229,255,0.16)]'
                          : 'bg-[#050812] border-white/8 hover:border-white/20'
                      }`}
                    >
                      <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-white">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-xs text-zinc-400 leading-snug">
                        {metric.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Metric Context Panel */}
              <div className="mt-5 p-4 rounded-xl bg-[#050812] border border-white/8">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs font-medium text-[#00E5FF]">
                    {activeMetric.label}
                  </span>
                  <span className="font-mono-tabular text-sm font-semibold text-white">
                    {activeMetric.value}
                  </span>
                </div>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  {activeMetric.detail}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
