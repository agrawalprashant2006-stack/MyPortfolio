import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  User,
  GraduationCap,
  Layers,
  FolderGit2,
  Terminal,
  Award,
  Mail,
} from 'lucide-react';

const dockItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Layers },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'problem-solving', label: 'DSA', icon: Terminal },
  { id: 'achievements', label: 'Achievements', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

/**
 * Floating bottom glassmorphic quick-navigation dock inspired by the reference site.
 * Appears on medium+ screens once scrolled past the very top and fades near the footer.
 */
export default function FloatingDock() {
  const [activeId, setActiveId] = useState('home');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const nearBottom = y + winHeight > docHeight - 180;

      setVisible(y > 260 && !nearBottom);

      const scrollPos = y + 200;
      for (let i = dockItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(dockItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(dockItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 md:block"
        >
          <nav
            aria-label="Quick Section Dock"
            className="flex items-center gap-1.5 rounded-full border border-slate-700/70 bg-[#081024]/80 px-3 py-2 backdrop-blur-xl shadow-[0_10px_40px_rgba(2,6,23,0.8),0_0_24px_rgba(139,92,246,0.2)]"
          >
            {dockItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  aria-label={item.label}
                  className={`group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-[0_0_16px_rgba(99,102,241,0.55)]'
                      : 'text-slate-300 hover:-translate-y-0.5 hover:bg-slate-800/80 hover:text-cyan-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-slate-700 bg-[#0b1224] px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
