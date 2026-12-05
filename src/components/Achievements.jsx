import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, FileBadge2, Trophy } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { achievementsData } from '../data/portfolioData';

export default function Achievements() {
  const getIcon = (type) => {
    switch (type) {
      case 'certification':
        return <FileBadge2 className="h-6 w-6 text-cyan-300" />;
      case 'achievement':
        return <Trophy className="h-6 w-6 text-amber-300" />;
      default:
        return <Award className="h-6 w-6 text-violet-300" />;
    }
  };

  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones"
          title="Certifications &"
          highlight="Achievements"
          subtitle="Verified academic performance, problem-solving milestones, and upcoming certifications."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {achievementsData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="gradient-border-card-strong flex flex-col justify-between rounded-3xl p-7 shadow-[0_0_32px_rgba(99,102,241,0.16)] transition-all duration-300 hover:shadow-[0_0_45px_rgba(139,92,246,0.28)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900/90">
                    {getIcon(item.type)}
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 font-mono-code text-[11px] font-medium ${
                      item.isPlaceholder
                        ? 'border border-amber-500/40 bg-amber-500/10 text-amber-300'
                        : 'border border-blue-500/40 bg-blue-500/10 text-blue-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-cyan-300">
                  {item.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-800/90 pt-4">
                {item.isPlaceholder ? (
                  <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/50 px-3.5 py-2.5 text-center text-xs text-slate-400">
                    Certificate image &amp; credential link ready to be added
                  </div>
                ) : item.linkUrl ? (
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200"
                  >
                    {item.linkLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Verified Academic Record
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
