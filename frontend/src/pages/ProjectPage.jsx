import React, { useEffect, useState } from 'react'
import TopBar from './TopBar'
import ActivityBar from '../components/ActivityBar'
import { AnimatePresence, motion } from 'motion/react';
import Explorer from '../components/Explorer';
import { useParams } from 'react-router-dom';
import { getProjectById } from '../features/project';
import { useDispatch } from 'react-redux';
import { getTree } from '../features/file';
import { setCurrentProject } from '../redux/projectSlice';
import { Code2, Eye, Maximize2Icon, MinimizeIcon } from 'lucide-react';
import Preview from '../components/Preview';
import Editior from '../components/Editior';
import BottomPanel from '../components/BottomPanel';
import AiChat from '../components/AiChat';

const ProjectPage = () => {
  const { id } = useParams();
  const [showPreview, setShowPreview] = useState(false);
  const [isPreviewFullScreen, setIsPreviewFullScreen] = useState(false);
  const [showExplorer, setShowExplorer] = useState(false);
  const [showAiChat, setShowAiChat] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [tree, setTree] = useState([]);
  const [openTabs, setOpenTabs] = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const [showBottomPanel, setShowBottomPanel] = useState(false);

  const dispatch = useDispatch();

  const handleGetProject = async () => {
    const data = await getProjectById(id);
    dispatch(setCurrentProject(data));
  }

  const loadTree = async () => {
    const data = await getTree(id);
    setTree(data);
  }

  useEffect(() => {
    handleGetProject();
    loadTree();
  }, [id])

  const openFile = (file) => {
    const exist = openTabs.find(tab => tab._id == file._id);
    if (!exist) setOpenTabs(prev => [...prev, file])
    setActiveTab(file);
    setShowPreview(false);
  }

  return (
    <div className="relative flex flex-col h-screen w-screen overflow-hidden bg-zinc-50 text-zinc-900 dark:bg-[#09090b] dark:text-zinc-100 transition-colors duration-200 selection:bg-indigo-500/30">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-indigo-500/10 blur-[110px] dark:bg-indigo-500/15"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-sky-500/10 blur-[110px] dark:bg-cyan-500/10"
      />

      {/* Top Navigation / Action Bar */}
      <div className="relative z-10 shrink-0">
        <TopBar showPreview={showPreview} setShowPreview={setShowPreview} />
      </div>

      {/* Main IDE Workspace (File Tree + Editor + AI Panel  */}
      <main className="flex flex-1 overflow-hidden">

        <ActivityBar 
        showExplorer={showExplorer} 
        showAiChat={showAiChat} 
        showTerminal={showBottomPanel} setShowExplorer={setShowExplorer} setShowAiChat={setShowAiChat} setShowTerminal={setShowBottomPanel} />

        <AnimatePresence initial={false}>
          {showExplorer && (
            <Explorer
              projectId={id}
              tree={tree}
              openFile={openFile}
              reloadTree={loadTree} />
          )}
        </AnimatePresence>

        {/* Preview and Editor */}
        <div className="relative flex w-full min-w-0 flex-1 flex-col overflow-hidden border-x border-zinc-200/80 dark:border-zinc-800/80 bg-white/40 dark:bg-zinc-950/40 transition-colors duration-200">
          {/* Floating Controls (Top Right) */}
          <div className="pointer-events-none absolute right-3 top-3 z-40 flex items-center gap-1.5">

            {/* Fullscreen Toggle */}
            {showPreview && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setIsPreviewFullScreen((v) => !v)}
                title={isPreviewFullScreen ? "Exit Fullscreen" : "Fullscreen Preview"}
                className="pointer-events-auto flex items-center justify-center rounded-lg border border-zinc-200/90 bg-white/90 p-1.5 text-zinc-600 shadow-md shadow-zinc-900/5 backdrop-blur-xl transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400 dark:shadow-black/40 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
              >
                {isPreviewFullScreen ? (
                  <MinimizeIcon size={14} />
                ) : (
                  <Maximize2Icon size={14} />
                )}
              </motion.button>
            )}

            {/* Editor / Preview Segmented Toggle */}
            <div className="pointer-events-auto flex items-center gap-0.5 rounded-lg border border-zinc-200/90 bg-white/90 p-1 shadow-md shadow-zinc-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#111113]/95 dark:shadow-black/40">

              <button
                type="button"
                onClick={() => {
                  setShowPreview(false);
                  setIsPreviewFullScreen(false);
                }}
                className={`relative flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${!showPreview
                  ? "text-zinc-900 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-300"
                  }`}
              >
                {!showPreview && (
                  <motion.div
                    layoutId="editor-preview-pill"
                    className="absolute inset-0 rounded-md bg-zinc-200/80 dark:bg-linear-to-b dark:from-zinc-700 dark:to-zinc-800 shadow-xs"
                    transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                  />
                )}
                <Code2 size={13} className="relative z-10" />
                <span className="relative z-10">Editor</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className={`relative flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${showPreview
                  ? "text-zinc-900 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-300"
                  }`}
              >
                {showPreview && (
                  <motion.div
                    layoutId="editor-preview-pill"
                    className="absolute inset-0 rounded-md bg-zinc-200/80 dark:bg-linear-to-b dark:from-zinc-700 dark:to-zinc-800 shadow-xs"
                    transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                  />
                )}
                <Eye size={13} className="relative z-10" />
                <span className="relative z-10">Preview</span>
              </button>

            </div>
          </div>



            <div className='flex min-h-0 flex-1 overflow-hidden'>
              {showPreview ? (
                <Preview tree={tree} />
              ) : (
                <Editior activeTab={activeTab} openTabs={openTabs}
                  setActiveTab={setActiveTab}
                  setOpenTabs={setOpenTabs} />
              )}
            </div>

          <AnimatePresence>
            {showPreview && isPreviewFullScreen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className='fixed inset-0 z-100 bg-white'
              >
                <Preview tree={tree} />
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setIsPreviewFullScreen(false)}
                  className="absolute right-2 top-2 z-110 flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#111113]/95 px-2.5 py-1.5 text-[11px] font-medium text-zinc-300 shadow-lg shadow-black/40 backdrop-blur hover:text-white"
                >

                  <MinimizeIcon size={14} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom panel(terminal) */}
          <AnimatePresence>
              {showBottomPanel && (
                <div className='max-h-[45vh] md:max-h-none'>
                  <BottomPanel projectId={id} onClose={() => setShowBottomPanel(false)} />
                </div>
              )}
          </AnimatePresence>
        </div>
          {/*  Ai Chat section */}
        <div className='w-full md:flex md:w-auto'>
          <AnimatePresence initial={false}>
            {showAiChat && (
              <AiChat projectId={id} /> 
            )}
          </AnimatePresence>
        </div>

      </main>

    </div>
  )
}

export default ProjectPage
