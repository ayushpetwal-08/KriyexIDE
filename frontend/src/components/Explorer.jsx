import { FolderTree, RefreshCcw } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useState } from 'react';
import Folder from './Folder';

const Explorer = ({ projectId, tree = [],openFile, reloadTree }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    if (!reloadTree) return;
    setIsRefreshing(true);
    try {
      await reloadTree();
    } finally {
      setTimeout(() => setIsRefreshing(false), 350);
    }
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="h-full w-64 shrink-0 flex flex-col border-r border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-950/70 backdrop-blur-md select-none transition-colors duration-200"
    >
      {/* Explorer Header */}
      <div className="h-9 px-3.5 flex items-center justify-between border-b border-zinc-200/60 dark:border-zinc-800/60">
        <span className="text-[11px] font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
          Explorer
        </span>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={handleRefresh}
          title="Refresh Explorer"
          className="p-1 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800/80 transition-colors cursor-pointer"
        >
          <RefreshCcw
            size={13}
            className={`transition-transform duration-300 ${
              isRefreshing ? 'animate-spin text-indigo-500 dark:text-indigo-400' : ''
            }`}
          />
        </motion.button>
      </div>

      {/* File Tree Container */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 px-1.5 space-y-0.5 scrollbar-thin scrollbar-thumb-zinc-300 dark:scrollbar-thumb-zinc-800">
        {tree.length === 0 ? (
          <div className="h-full min-h-45 flex flex-col items-center justify-center gap-2.5 px-4 text-center">
            <div className="p-2.5 rounded-xl bg-zinc-200/60 dark:bg-zinc-900/90 border border-zinc-300/60 dark:border-zinc-800/80 text-zinc-400 dark:text-zinc-500">
              <FolderTree size={20} strokeWidth={1.6} />
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Empty Workspace
              </p>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
                Create a file or folder to get started
              </p>
            </div>
          </div>
        ) : (
          tree.map((node) => (
            <Folder
              key={node._id || node.id || node.name}
              projectId={projectId}
              node={node}
              tree={tree}
              openFile={openFile}
              reloadTree={reloadTree}

            />
          ))
        )}
      </div>
    </motion.aside>
  );
};

export default Explorer;
