import { useSelector } from 'react-redux';
import { motion } from 'motion/react';
import { Code2, Eye } from 'lucide-react';

const TopBar = ({showPreview, setShowPreview}) => {
  const { currentProject } = useSelector((state) => state.project);

  return (
    <header className="h-12 w-full px-4 flex items-center justify-between border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md transition-colors duration-200">
      
      {/* Left Side Content */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Brand Logo */}
        <div className="flex items-center gap-1.5 font-semibold tracking-tight text-sm select-none">
          <span className="h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
          <span className="bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-900 dark:from-white dark:via-zinc-200 dark:to-zinc-400 bg-clip-text text-transparent">
            KriyexIDE
          </span>
        </div>

        {/* Subtle Vertical Divider */}
        <div className="h-4 w-[1px] bg-zinc-300/80 dark:bg-zinc-800" />

        {/* Project Badge */}
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-zinc-100/80 dark:bg-zinc-900/80 border border-zinc-200/70 dark:border-zinc-800/70 min-w-0">
          <span className="text-xs leading-none select-none">📁</span>
          <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 truncate max-w-[160px] sm:max-w-[240px]">
            {currentProject?.name || "Untitled Project"}
          </span>
        </div>
      </div>

      {/* Right Side Content */}
      <div className="flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowPreview((v) => !v)}
          title={showPreview ? "Show Editor" : "Show Preview"}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all duration-150 cursor-pointer ${
            showPreview
              ? "bg-sky-500/10 text-sky-600 border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400 dark:border-sky-500/30 shadow-[0_0_12px_rgba(14,165,233,0.15)]"
              : "bg-zinc-100/80 text-zinc-600 border-zinc-200/80 hover:bg-zinc-200/70 hover:text-zinc-900 dark:bg-zinc-900/90 dark:text-zinc-400 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          }`}
        >
          {showPreview ? (
            <>
              <Eye size={15} className="text-sky-500 dark:text-sky-400" />
              <span className="hidden sm:inline">Preview</span>
            </>
          ) : (
            <>
              <Code2 size={15} />
              <span className="hidden sm:inline">Editor</span>
            </>
          )}
        </motion.button>
      </div>

    </header>
  );
};

export default TopBar;
