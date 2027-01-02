import { Bot, Files, SquareTerminal } from 'lucide-react';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

function ActivityIcon({ icon: Icon, label, active, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex w-full items-center justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Active Left Indicator Line */}
      {active && (
        <motion.div
          layoutId="activity-indicator"
          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
          className="absolute bottom-1.5 left-0 top-1.5 w-[2.5px] rounded-r-full bg-gradient-to-b from-indigo-500 to-sky-500 shadow-[0_0_10px_rgba(99,102,241,0.55)] dark:from-indigo-400 dark:to-cyan-400"
        />
      )}

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        onClick={onClick}
        aria-label={label}
        className={`relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-all duration-150 ${
          active
            ? 'border border-indigo-500/20 bg-indigo-500/12 text-indigo-600 shadow-[0_4px_12px_-4px_rgba(99,102,241,0.35)] dark:border-indigo-400/25 dark:bg-indigo-500/18 dark:text-indigo-300'
            : 'border border-transparent text-slate-500 hover:border-slate-200/80 hover:bg-white/90 hover:text-slate-900 dark:text-slate-400 dark:hover:border-white/[0.08] dark:hover:bg-white/[0.06] dark:hover:text-white'
        }`}
      >
        <Icon size={18.5} strokeWidth={active ? 2.2 : 1.75} />
      </motion.button>

      {/* Floating Tooltip on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: -6, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -4, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className="pointer-events-none absolute left-full z-50 ml-3 whitespace-nowrap rounded-lg border border-slate-200/90 bg-slate-900 px-2.5 py-1 text-[11.5px] font-medium text-white shadow-[0_10px_24px_-6px_rgba(15,23,42,0.35)] dark:border-white/[0.12] dark:bg-[#14161e] dark:text-slate-100 dark:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.75)]"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ActivityBar = ({
  showExplorer,
  showAiChat,
  showTerminal,
  setShowExplorer,
  setShowAiChat,
  setShowTerminal,
}) => {
  return (
    <aside className="flex h-full w-13 shrink-0 select-none flex-col items-center justify-between border-r border-slate-200/80 bg-white/80 py-3 backdrop-blur-xl transition-colors duration-200 dark:border-white/[0.07] dark:bg-[#090a0e]/88">

      {/* Top Icons (Explorer & AI Chat) */}
      <div className="flex w-full flex-col items-center gap-2">
        <ActivityIcon
          icon={Files}
          label="Explorer"
          active={showExplorer}
          onClick={() => setShowExplorer((v) => !v)}
        />

        <ActivityIcon
          icon={Bot}
          label="AI Chat"
          active={showAiChat}
          onClick={() => setShowAiChat((v) => !v)}
        />
      </div>

      {/* Bottom Section (Divider + Terminal Icon) */}
      <div className="flex w-full flex-col items-center gap-2.5">
        <div className="h-[1px] w-7 bg-gradient-to-r from-transparent via-slate-300/90 to-transparent dark:via-white/[0.14]" />
        <ActivityIcon
          icon={SquareTerminal}
          label="Terminal"
          active={showTerminal}
          onClick={() => setShowTerminal((v) => !v)}
        />
      </div>

    </aside>
  );
};

export default ActivityBar;
