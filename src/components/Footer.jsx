import React from 'react';
import { ArrowUp } from 'lucide-react';
import { navLinks, personalInfo, socialProfiles } from '../data/portfolioData';
import { SocialLogo } from './TechIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#020617]/95 pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl gradient-border-card-strong font-mono-code text-sm font-bold text-white">
                PA
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">
                  {personalInfo.name}
                </h3>
                <p className="text-xs font-medium text-violet-300">
                  Aspiring Software Developer
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              B.Tech Computer Science student at GLA University, Mathura — building strong DSA fundamentals in Java and real-world full-stack web applications.
            </p>

            <div className="mt-5 flex items-center gap-3">
              {socialProfiles.map((profile) => (
                <a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={profile.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-violet-500/60 hover:text-white"
                >
                  <SocialLogo id={profile.id} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-5">
            <h4 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-slate-400">
              Quick Navigation
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div className="flex flex-col items-start justify-between md:col-span-2 md:items-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-blue-500/50 hover:text-white"
            >
              <ArrowUp className="h-4 w-4 text-blue-400" />
              Back to Top
            </button>
          </div>
        </div>

        {/* Bottom Gradient Bar */}
        <div className="gradient-border-card flex flex-col items-center justify-between gap-2 rounded-2xl px-6 py-4 text-center text-xs text-slate-300 sm:flex-row sm:text-sm">
          <p>© {new Date().getFullYear()} Prashant Agrawal. All rights reserved.</p>
          <p className="font-medium text-slate-200">
            Designed &amp; Developed by{' '}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text font-bold text-transparent">
              Prashant Agrawal
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
