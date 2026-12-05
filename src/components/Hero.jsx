import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { personalInfo, socialProfiles } from '../data/portfolioData';
import { SocialLogo } from './TechIcons';

function useTypewriter(words, typingSpeed = 75, deletingSpeed = 42, pauseMs = 1400) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[index];

    if (!deleting && subIndex === currentWord.length) {
      const timeout = setTimeout(() => setDeleting(true), pauseMs);
      return () => clearTimeout(timeout);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? deletingSpeed : typingSpeed
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, words, typingSpeed, deletingSpeed, pauseMs]);

  return words[index].substring(0, subIndex);
}

export default function Hero() {
  const typedRole = useTypewriter(personalInfo.typingRoles);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Ambient Hero Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-blue-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-violet-600/15 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/75 px-4 py-1.5 text-xs font-semibold tracking-wide backdrop-blur-md shadow-[0_0_24px_rgba(56,189,248,0.14)]">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span className="neon-text-gradient uppercase">Welcome to My Portfolio</span>
            <span className="hidden text-slate-600 sm:inline">•</span>
            <span className="hidden text-slate-300 sm:inline">B.Tech CSE &apos;29</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.12]">
            Hi, I&apos;m{' '}
            <span className="neon-text-gradient block sm:inline">
              {personalInfo.name}
            </span>
          </h1>

          {/* Typing Subtitle */}
          <div className="mt-4 flex min-h-[2.5rem] items-center justify-center lg:justify-start">
            <p className="font-mono-code text-lg font-medium text-slate-300 sm:text-2xl">
              <span className="text-slate-400">I&apos;m a </span>
              <span className="font-semibold text-cyan-300">{typedRole}</span>
              <span className="ml-0.5 inline-block h-6 w-[2px] animate-pulse bg-cyan-400 align-middle" />
            </p>
          </div>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
            {personalInfo.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(79,70,229,0.45)] transition-all duration-300 hover:scale-[1.03] hover:from-blue-500 hover:to-violet-500 hover:shadow-[0_0_35px_rgba(99,102,241,0.65)]"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              href={personalInfo.resumeUrl}
              download="Prashant_Agrawal_Resume.pdf"
              className="btn-glow-border inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white backdrop-blur-md hover:scale-[1.03]"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              Download Resume
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-200 transition-all duration-300 hover:scale-[1.03] hover:border-violet-400 hover:bg-violet-500/20 hover:text-white"
            >
              <Mail className="h-4 w-4 text-violet-300" />
              Contact Me
            </button>
          </div>

          {/* Social Buttons Pill */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <span className="mr-1 text-xs font-medium uppercase tracking-wider text-slate-400">
              Find me on
            </span>
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-800/90 bg-slate-900/75 p-1.5 backdrop-blur-md">
              {socialProfiles.map((profile) => (
                <a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.name} profile`}
                  className="group inline-flex items-center gap-2 rounded-full border border-transparent bg-slate-950/60 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-slate-800 hover:text-white hover:shadow-[0_0_18px_rgba(34,211,238,0.22)]"
                >
                  <SocialLogo
                    id={profile.id}
                    className={`h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${
                      profile.id === 'linkedin'
                        ? 'text-[#0a66c2]'
                        : profile.id === 'leetcode'
                        ? 'text-[#ffa116]'
                        : 'text-white'
                    }`}
                  />
                  <span>{profile.name}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column — Circular Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div className="relative animate-float-slow">
            {/* Outer Ambient Aura */}
            <div className="absolute -inset-5 rounded-full bg-gradient-to-tr from-blue-600/35 via-violet-600/35 to-cyan-400/30 blur-2xl" />

            {/* Circular Gradient Ring */}
            <div className="violet-aura-ring relative h-60 w-60 rounded-full bg-gradient-to-tr from-blue-500 via-violet-500 to-cyan-400 p-[5px] transition-transform duration-500 hover:scale-[1.03] sm:h-76 sm:w-76 lg:h-[340px] lg:w-[340px]">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#020617] p-1.5">
                <img
                  src={personalInfo.photoUrl}
                  alt="Prashant Agrawal"
                  className="h-full w-full rounded-full object-cover object-top"
                />
              </div>
            </div>

            {/* Subtle Floating Highlights */}
            <div className="absolute -bottom-2 -left-4 rounded-2xl border border-blue-500/35 bg-[#091126]/95 px-3.5 py-2 backdrop-blur-md shadow-xl sm:-left-6">
              <p className="text-xs font-bold text-white">9.0 CPI</p>
              <p className="text-[11px] text-slate-400">1st Year B.Tech CSE</p>
            </div>

            <div className="absolute -top-2 -right-3 rounded-2xl border border-violet-500/35 bg-[#091126]/95 px-3.5 py-2 backdrop-blur-md shadow-xl sm:-right-5">
              <p className="text-xs font-bold text-cyan-300">200+ Solved</p>
              <p className="text-[11px] text-slate-400">LeetCode • Java</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
