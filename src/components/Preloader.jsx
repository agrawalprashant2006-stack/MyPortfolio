import React from 'react';
import { motion } from 'framer-motion';

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#020617]"
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="relative flex h-20 w-20 items-center justify-center rounded-2xl gradient-border-card-strong shadow-[0_0_40px_rgba(139,92,246,0.35)]"
        >
          <span className="font-mono-code text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
            &lt;PA/&gt;
          </span>
        </motion.div>

        <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-slate-800/80">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="h-full w-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mt-3 font-mono-code text-xs tracking-widest uppercase text-slate-400"
        >
          Prashant Agrawal
        </motion.p>
      </div>
    </motion.div>
  );
}
