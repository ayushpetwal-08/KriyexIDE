import { Bot, Files, SquareTerminal } from 'lucide-react';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

function ActivityIcon({ icon: Icon, label, active, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex items-center justify-center w-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Active Left Indicator Line */}
      {active && (
        <motion.div
          layoutId="activity-indicator"
          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
          className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-r-full bg-indigo-500 dark:bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.6)]"
        />
      )}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        onClick={onClick}
        aria-label={label}
        className={`relative flex items-center justify-center h-9 w-9 rounded-lg transition-colors duration-150 cursor-pointer ${
          active
            ? 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400'
            : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/60 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800/70'
        }`}
      >
        <Icon size={19} strokeWidth={active ? 2.1 : 1.75} />
      </motion.button>

      {/* Floating Tooltip on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: -6, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -4, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className="pointer-events-none absolute left-full ml-2.5 z-50 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shadow-lg border bg-zinc-900 text-zinc-100 border-zinc-800 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700/80"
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
    <aside className="h-full w-12 shrink-0 py-2.5 flex flex-col items-center justify-between border-r border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md select-none transition-colors duration-200">
      
      {/* Top Icons (Explorer & AI Chat) */}
      <div className="flex flex-col items-center gap-2 w-full">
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
      <div className="flex flex-col items-center gap-2.5 w-full">
        <div className="w-6 h-[1px] bg-zinc-200 dark:bg-zinc-800" />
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
