import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, Award, School } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { educationTimeline } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Journey"
          title="My"
          highlight="Education"
          subtitle="Consistent academic performance and continuous growth in Computer Science."
        />

        <div className="relative pl-8 sm:pl-12">
          {/* Vertical Gradient Line */}
          <div className="absolute left-3.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400/30 sm:left-5" />

          <div className="space-y-8">
            {educationTimeline.map((item, idx) => {
              const Icon = item.isCurrent ? GraduationCap : School;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute -left-8 top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 sm:-left-12 sm:h-10 sm:w-10 ${
                      item.isCurrent
                        ? 'border-cyan-400 bg-[#0b1224] text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                        : 'border-violet-500/70 bg-[#0b1224] text-violet-300 shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                    }`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  {/* Card */}
                  <div className="group rounded-3xl border border-slate-800/90 bg-[#0b1224]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-[0_12px_36px_rgba(99,102,241,0.18)] sm:p-7">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                              item.isCurrent
                                ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                                : 'border border-slate-700 bg-slate-800/70 text-slate-300'
                            }`}
                          >
                            {item.isCurrent && (
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                            )}
                            {item.status}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono-code text-xs font-medium text-blue-300">
                            <Calendar className="h-3.5 w-3.5" />
                            {item.period}
                          </span>
                        </div>

                        <h3 className="mt-3 text-lg font-bold text-white sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-violet-300 sm:text-base">
                          {item.institution}
                        </p>
                      </div>

                      <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-blue-500/10 to-violet-500/10 px-4 py-2 text-sm font-bold text-cyan-300">
                        <Award className="h-4 w-4 text-cyan-400" />
                        {item.metric}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                      {item.details}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
