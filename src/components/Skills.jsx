import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { skillCategories } from '../data/portfolioData';
import { TechIcon } from './TechIcons';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technologies & Foundations"
          title="My Technical"
          highlight="Arsenal"
          subtitle="Languages, frameworks, databases, tools, CS core subjects, and cloud fundamentals I actively work with."
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.45)]'
                : 'border border-slate-800 bg-slate-900/75 text-slate-300 hover:border-violet-500/40 hover:text-white'
            }`}
          >
            All Skills
          </button>

          {skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.45)]'
                  : 'border border-slate-800 bg-slate-900/75 text-slate-300 hover:border-violet-500/40 hover:text-white'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Categorized Skill Cards */}
        <div className="space-y-8">
          {visibleCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: catIdx * 0.05 }}
              className="rounded-3xl border border-slate-800/85 bg-[#0a1022]/85 p-6 backdrop-blur-md sm:p-8"
            >
              <div className="mb-6 flex flex-col gap-1 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400 sm:text-sm">
                    {category.subtitle}
                  </p>
                </div>
                <span className="mt-2 inline-flex w-fit items-center rounded-full border border-slate-700/80 bg-slate-900/90 px-3 py-1 font-mono-code text-xs text-slate-300 sm:mt-0">
                  {category.skills.length}{' '}
                  {category.skills.length === 1 ? 'skill' : 'skills'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -5, scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-800/90 bg-[#12082b]/55 p-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-violet-400/60 hover:bg-gradient-to-br hover:from-indigo-500/20 hover:via-violet-500/15 hover:to-pink-500/10 hover:shadow-[0_0_26px_rgba(139,92,246,0.25)]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900/90 ring-1 ring-slate-800 transition-transform duration-300 group-hover:scale-110 group-hover:ring-cyan-400/40">
                      <TechIcon iconKey={skill.iconKey} className="h-7 w-7" />
                    </div>
                    <span className="text-xs font-semibold leading-snug text-slate-200 group-hover:text-white sm:text-sm">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
