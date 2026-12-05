import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { socialProfiles } from '../data/portfolioData';
import { SocialLogo } from './TechIcons';

export default function CodingProfiles() {
  return (
    <section id="profiles" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Connect With Me"
          title="My Coding"
          highlight="Profiles"
          subtitle="Follow my code repositories, problem-solving progress, and professional updates."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {socialProfiles.map((profile, idx) => (
            <motion.a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800/90 bg-[#0b1224]/90 p-7 transition-all duration-300 ${profile.glow}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900/90 text-white transition-transform duration-300 group-hover:scale-110">
                    <SocialLogo
                      id={profile.id}
                      className={`h-7 w-7 ${
                        profile.id === 'linkedin'
                          ? 'text-[#0a66c2]'
                          : profile.id === 'leetcode'
                          ? 'text-[#ffa116]'
                          : 'text-white'
                      }`}
                    />
                  </div>

                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-400 transition-all duration-300 group-hover:border-violet-400/50 group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {profile.name}
                </h3>
                <p className="mt-1 font-mono-code text-xs text-slate-400">
                  {profile.handle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {profile.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-blue-300 group-hover:text-cyan-300">
                <span>Open {profile.name} Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
