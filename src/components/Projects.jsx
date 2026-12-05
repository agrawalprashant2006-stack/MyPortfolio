import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Expand,
  Github,
  Info,
  Terminal,
  Layout,
  X,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [demoNoticeOpen, setDemoNoticeOpen] = useState(false);

  const wanderlust = projectsData[0];
  const secondaryProjects = projectsData.slice(1);
  const totalSlides = wanderlust.screenshots.length;

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Practical Work"
          title="Featured"
          highlight="Projects"
          subtitle="Real-world full-stack applications, frontend craftsmanship, and structured DSA implementations."
        />

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Featured Project 1: WanderLust (Full-width spotlight card) */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="gradient-border-card group overflow-hidden rounded-3xl p-6 shadow-[0_0_45px_rgba(30,58,138,0.2)] transition-all duration-300 hover:shadow-[0_0_55px_rgba(139,92,246,0.28)] lg:col-span-12 sm:p-8"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Interactive Screenshot Carousel */}
              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/90 px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="font-mono-code text-[11px] text-slate-400">
                      {wanderlust.screenshots[activeSlide].caption}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Expand project screenshot"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                    >
                      <Expand className="h-3.5 w-3.5" />
                      Zoom
                    </button>
                  </div>

                  <div
                    onClick={() => setLightboxOpen(true)}
                    className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-slate-900"
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={wanderlust.screenshots[activeSlide].src}
                        src={wanderlust.screenshots[activeSlide].src}
                        alt={`WanderLust - ${wanderlust.screenshots[activeSlide].caption}`}
                        initial={{ opacity: 0.2, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.2 }}
                        transition={{ duration: 0.3 }}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </AnimatePresence>
                  </div>

                  {/* Carousel Controls */}
                  <div className="flex items-center justify-between border-t border-slate-800/90 bg-slate-900/90 px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      {wanderlust.screenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-label={`View screenshot ${idx + 1}`}
                          className={`h-2 cursor-pointer rounded-full transition-all ${
                            activeSlide === idx
                              ? 'w-6 bg-gradient-to-r from-blue-400 to-violet-400'
                              : 'w-2 bg-slate-600 hover:bg-slate-400'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous screenshot"
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-200 hover:border-violet-400 hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <span className="font-mono-code text-xs text-slate-400">
                        {activeSlide + 1}/{totalSlides}
                      </span>
                      <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next screenshot"
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-200 hover:border-violet-400 hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span className="inline-flex items-center rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 font-mono-code text-xs font-medium text-cyan-300">
                    {wanderlust.tag}
                  </span>

                  <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                    {wanderlust.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {wanderlust.description}
                  </p>

                  <div className="mt-6">
                    <p className="mb-2.5 font-mono-code text-xs uppercase tracking-wider text-slate-400">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {wanderlust.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 py-1 text-xs font-medium text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={wanderlust.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all hover:scale-[1.03] hover:from-blue-500 hover:to-violet-500"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Repo
                  </a>

                  <button
                    type="button"
                    onClick={() => setDemoNoticeOpen((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-all hover:border-cyan-400/50 hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4 text-cyan-400" />
                    Live Demo (Pending)
                  </button>
                </div>

                <AnimatePresence>
                  {demoNoticeOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="mt-4 flex items-start gap-2.5 rounded-xl border border-blue-500/35 bg-blue-500/10 p-3 text-xs text-blue-200"
                    >
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                      <span>
                        Deployment URL is currently a placeholder until hosted live. Meanwhile, you can inspect the full codebase on GitHub or zoom through all 3 application screenshots above.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.article>

          {/* Secondary Projects (Portfolio + DSA Repo) */}
          {secondaryProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800/90 bg-[#0b1224]/90 p-6 transition-all duration-300 hover:border-violet-500/50 hover:shadow-[0_12px_36px_rgba(139,92,246,0.2)] lg:col-span-6 sm:p-7"
            >
              <div>
                {/* Visual Preview Header */}
                {project.previewType === 'portfolio-mockup' ? (
                  <div className="relative mb-6 overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-[#060d24] via-[#0d112b] to-[#130a2e] p-5">
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/15 px-2.5 py-0.5 font-mono-code text-[10px] text-violet-300">
                        <Layout className="h-3 w-3" />
                        Responsive UI
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div>
                        <div className="h-2.5 w-24 rounded-full bg-blue-500/40" />
                        <div className="mt-2.5 h-4 w-44 rounded-md bg-gradient-to-r from-blue-400/60 to-violet-400/60" />
                        <div className="mt-2 h-2 w-36 rounded-full bg-slate-700" />
                        <div className="mt-4 flex gap-2">
                          <div className="h-6 w-16 rounded-full bg-blue-600/50" />
                          <div className="h-6 w-16 rounded-full border border-slate-700" />
                        </div>
                      </div>
                      <div className="h-20 w-20 shrink-0 rounded-full border-2 border-violet-500/60 bg-slate-900/90 p-1 shadow-[0_0_24px_rgba(139,92,246,0.35)]">
                        <img
                          src="/images/myPhoto.jpg"
                          alt="Portfolio avatar preview"
                          className="h-full w-full rounded-full object-cover object-top"
                        />
                      </div>
                    </div>

                    {/* Interactive Hover Overlay (Desktop) */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/75 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
                      <a
                        href="#home"
                        className="inline-flex items-center gap-2 rounded-xl border border-violet-400/70 bg-[#141428]/95 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.45)] transition-transform duration-200 hover:scale-105 hover:bg-violet-600"
                      >
                        <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                        Jump to Hero Preview
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="relative mb-6 overflow-hidden rounded-2xl border border-slate-800 bg-[#050a18] p-5 font-mono-code text-xs">
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                      <span className="inline-flex items-center gap-1.5 text-cyan-300">
                        <Terminal className="h-3.5 w-3.5" />
                        DSA / Java Practice
                      </span>
                      <span className="text-[11px] text-slate-500">Solution.java</span>
                    </div>
                    <pre className="mt-3 overflow-x-auto leading-relaxed text-slate-300">
                      <code>
                        <span className="text-violet-400">class</span>{' '}
                        <span className="text-cyan-300">Solution</span> {'{\n'}
                        {'  '}
                        <span className="text-blue-400">public int</span>{' '}
                        <span className="text-amber-300">solve</span>(int[] nums) {'{\n'}
                        {'    '}
                        <span className="text-slate-500">// Clean &amp; optimized Java DSA</span>
                        {'\n    '}
                        <span className="text-violet-400">return</span> result;{'\n'}
                        {'  }\n'}
                        {'}'}
                      </code>
                    </pre>

                    {/* Interactive Hover Overlay (Desktop) */}
                    {project.githubUrl && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/75 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-violet-400/70 bg-[#141428]/95 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.45)] transition-transform duration-200 hover:scale-105 hover:bg-violet-600"
                        >
                          <Github className="h-4 w-4 text-cyan-300" />
                          Browse Java Solutions
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <span className="inline-flex items-center rounded-full border border-violet-500/35 bg-violet-500/10 px-3 py-1 font-mono-code text-xs font-medium text-violet-300">
                  {project.tag}
                </span>

                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800/90 pt-5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.35)] transition-all hover:scale-[1.03] hover:from-blue-500 hover:to-violet-500"
                  >
                    <Github className="h-4 w-4" />
                    View on GitHub
                  </a>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-all hover:border-cyan-400/50 hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4 text-cyan-400" />
                    {project.liveDemoLabel}
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Screenshot Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-700 bg-[#070d1f] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
                <div>
                  <h4 className="text-sm font-bold text-white sm:text-base">
                    {wanderlust.title}
                  </h4>
                  <p className="text-xs text-slate-400">
                    {wanderlust.screenshots[activeSlide].caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close screenshot preview"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:border-violet-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative bg-slate-950">
                <img
                  src={wanderlust.screenshots[activeSlide].src}
                  alt={wanderlust.screenshots[activeSlide].caption}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between border-t border-slate-800 px-5 py-3">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-violet-400 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <span className="font-mono-code text-xs text-slate-400">
                  Screenshot {activeSlide + 1} of {totalSlides}
                </span>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-violet-400 hover:text-white"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
