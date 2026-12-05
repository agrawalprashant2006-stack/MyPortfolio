import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle2, Code2, Cpu, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { problemSolvingData } from '../data/portfolioData';
import { SocialLogo, TechIcon } from './TechIcons';

export default function ProblemSolving() {
  return (
    <section id="problem-solving" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Algorithmic Practice"
          title="Problem Solving &"
          highlight="DSA Journey"
          subtitle="Dedicated practice in Data Structures and Algorithms using Java to write clean, optimized, and scalable solutions."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Prominent LeetCode Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="gradient-border-card-strong relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 shadow-[0_0_45px_rgba(99,102,241,0.22)] lg:col-span-5 sm:p-8"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-500/15 blur-3xl" />

            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/40 bg-amber-500/10 text-amber-400 shadow-[0_0_24px_rgba(245,158,11,0.22)]">
                    <SocialLogo id="leetcode" className="h-8 w-8" />
                  </div>
                  <div>
                    <span className="font-mono-code text-xs uppercase tracking-wider text-amber-300">
                      Competitive Practice
                    </span>
                    <h3 className="text-xl font-bold text-white">LeetCode</h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-200">
                  <TechIcon iconKey="java" className="h-4 w-4" />
                  {problemSolvingData.primaryLanguage}
                </span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
                  <p className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
                    {problemSolvingData.problemsSolved}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    Problems Solved
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">
                    {problemSolvingData.primaryLanguage}
                  </p>
                  <p className="mt-2 text-xs font-medium text-slate-400">
                    Primary Language
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {problemSolvingData.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={problemSolvingData.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(245,158,11,0.35)] transition-all duration-300 hover:scale-[1.02] hover:from-amber-400 hover:to-orange-400"
            >
              Visit My LeetCode Profile
              <ExternalLink className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Core DSA Topics & Approach */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-800/90 bg-[#0b1224]/90 p-7 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    Core DSA Topics Practiced
                  </h3>
                  <p className="text-xs text-slate-400 sm:text-sm">
                    Strengthening algorithmic thinking and logical reasoning step by step
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {problemSolvingData.topics.map((topic, idx) => (
                  <motion.span
                    key={topic}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.03 }}
                    whileHover={{ y: -2 }}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
                    {topic}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-800/90 pt-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Zap className="h-4 w-4 text-cyan-400" />
                  Optimized Solutions
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Analyzing time and space complexity to move from brute-force ideas to clean, optimal algorithms.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Cpu className="h-4 w-4 text-violet-400" />
                  Consistent Daily Habit
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Practicing problems regularly in Java and documenting implementations in my public DSA repository.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
