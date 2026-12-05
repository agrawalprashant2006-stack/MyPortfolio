import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Code2, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { aboutHighlightCards, personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who I Am"
          title="About"
          highlight="Me"
          subtitle="B.Tech Computer Science student focused on building strong algorithmic foundations and practical full-stack web applications."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="gradient-border-card rounded-3xl p-7 sm:p-9 lg:col-span-7 shadow-[0_0_40px_rgba(30,58,138,0.18)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(99,102,241,0.25)]"
          >
            <div className="mb-6 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                <GraduationCap className="h-3.5 w-3.5" />
                {personalInfo.degree}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
                <MapPin className="h-3.5 w-3.5" />
                {personalInfo.university}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                <Code2 className="h-3.5 w-3.5" />
                {personalInfo.currentStatus}
              </span>
            </div>

            <div className="mb-5 rounded-2xl border border-blue-500/20 bg-slate-900/60 p-4">
              <p className="font-mono-code text-xs font-semibold tracking-wide text-cyan-300">
                {personalInfo.profession}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {personalInfo.professionalIntro[0]} {personalInfo.professionalIntro[1]}
              </p>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
              {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-2 border-t border-slate-800/90 pt-5 text-xs font-medium text-slate-400">
              <Sparkles className="h-4 w-4 text-violet-400 shrink-0" />
              <span>
                Open to software engineering internships, collaborative projects, and learning opportunities.
              </span>
            </div>
          </motion.div>

          {/* Highlight Stat Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {aboutHighlightCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800/90 bg-[#0b1224]/90 p-6 transition-all duration-300 hover:border-violet-500/50 hover:shadow-[0_0_32px_rgba(139,92,246,0.2)]"
              >
                <div
                  className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${card.accent} opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-25`}
                />

                <div>
                  <span
                    className={`inline-block bg-gradient-to-r ${card.accent} bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl`}
                  >
                    {card.value}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-white">
                    {card.label}
                  </h3>
                </div>

                <p className="mt-4 text-xs font-medium text-slate-400">
                  {card.sublabel}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
