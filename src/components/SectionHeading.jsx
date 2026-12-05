import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, highlight, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 font-mono-code text-xs font-medium tracking-wider uppercase text-violet-300 shadow-[0_0_20px_rgba(139,92,246,0.12)]">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          {eyebrow}
        </span>
      )}

      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      <div className="mx-auto mt-4 h-1 w-28 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 shadow-[0_0_16px_rgba(99,102,241,0.55)]" />

      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
