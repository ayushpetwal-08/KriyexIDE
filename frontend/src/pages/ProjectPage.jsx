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
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#f8fafc] text-slate-900 antialiased selection:bg-indigo-500/20 dark:bg-[#060608] dark:text-slate-100 transition-colors duration-200">

      {/* Ambient IDE Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-36 -left-32 h-[420px] w-[520px] rounded-full bg-indigo-500/[0.08] blur-[140px] dark:bg-indigo-500/[0.12]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-36 -right-32 h-[420px] w-[520px] rounded-full bg-sky-500/[0.07] blur-[140px] dark:bg-cyan-500/[0.09]"
      />

      {/* Top Navigation / Action Bar */}
      <div className="relative z-20 shrink-0 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#0b0c10]/85">
        <TopBar showPreview={showPreview} setShowPreview={setShowPreview} />
      </div>

      {/* Main IDE Workspace (File Tree + Editor + AI Panel) */}
      <main className="relative z-10 flex min-h-0 flex-1 overflow-hidden">

        <ActivityBar
          showExplorer={showExplorer}
          showAiChat={showAiChat}
          showTerminal={showBottomPanel}
          setShowExplorer={setShowExplorer}
          setShowAiChat={setShowAiChat}
          setShowTerminal={setShowBottomPanel}
        />

        <AnimatePresence initial={false}>
          {showExplorer && (
            <Explorer
              projectId={id}
              tree={tree}
              openFile={openFile}
              reloadTree={loadTree}
            />
          )}
        </AnimatePresence>

        {/* Preview and Editor */}
        <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden border-x border-slate-200/80 bg-white/75 backdrop-blur-sm transition-colors duration-200 dark:border-white/[0.07] dark:bg-[#0a0b0f]/80">

          {/* Floating Controls (Top Right) */}
          <div className="pointer-events-none absolute right-3.5 top-3.5 z-40 flex items-center gap-1.5">

            {/* Fullscreen Toggle */}
            {showPreview && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setIsPreviewFullScreen((v) => !v)}
                title={isPreviewFullScreen ? "Exit Fullscreen" : "Fullscreen Preview"}
                className="pointer-events-auto flex cursor-pointer items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 p-2 text-slate-600 shadow-[0_8px_20px_-8px_rgba(15,23,42,0.2)] ring-1 ring-inset ring-white/80 backdrop-blur-xl transition-all hover:-translate-y-[0.5px] hover:bg-slate-50 hover:text-slate-900 dark:border-white/[0.1] dark:bg-[#11131a]/90 dark:text-slate-400 dark:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.65)] dark:ring-white/[0.04] dark:hover:border-white/[0.18] dark:hover:bg-[#181b24] dark:hover:text-white"
              >
                {isPreviewFullScreen ? (
                  <MinimizeIcon size={14} />
                ) : (
                  <Maximize2Icon size={14} />
                )}
              </motion.button>
            )}

            {/* Editor / Preview Segmented Toggle */}
            <div className="pointer-events-auto flex items-center gap-0.5 rounded-xl border border-slate-200/90 bg-white/90 p-1 shadow-[0_8px_22px_-8px_rgba(15,23,42,0.2)] ring-1 ring-inset ring-white/80 backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#11131a]/92 dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.7)] dark:ring-white/[0.04]">

              <button
                type="button"
                onClick={() => {
                  setShowPreview(false);
                  setIsPreviewFullScreen(false);
                }}
                className={`relative flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11.5px] font-semibold tracking-tight transition-colors ${!showPreview
                  ? "text-slate-900 dark:text-white"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
              >
                {!showPreview && (
                  <motion.div
                    layoutId="editor-preview-pill"
                    className="absolute inset-0 rounded-lg border border-slate-200/70 bg-slate-100/95 shadow-xs dark:border-white/[0.12] dark:bg-gradient-to-b dark:from-[#232734] dark:to-[#181b24]"
                    transition={{ type: "spring", duration: 0.35, bounce: 0.14 }}
                  />
                )}
                <Code2 size={13.5} className="relative z-10" />
                <span className="relative z-10">Editor</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className={`relative flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11.5px] font-semibold tracking-tight transition-colors ${showPreview
                  ? "text-slate-900 dark:text-white"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
              >
                {showPreview && (
                  <motion.div
                    layoutId="editor-preview-pill"
                    className="absolute inset-0 rounded-lg border border-slate-200/70 bg-slate-100/95 shadow-xs dark:border-white/[0.12] dark:bg-gradient-to-b dark:from-[#232734] dark:to-[#181b24]"
                    transition={{ type: "spring", duration: 0.35, bounce: 0.14 }}
                  />
                )}
                <Eye size={13.5} className="relative z-10" />
                <span className="relative z-10">Preview</span>
              </button>

            </div>
          </div>

          <div className="flex min-h-0 flex-1 overflow-hidden">
            {showPreview ? (
              <Preview tree={tree} />
            ) : (
              <Editior
                activeTab={activeTab}
                openTabs={openTabs}
                setActiveTab={setActiveTab}
                setOpenTabs={setOpenTabs}
              />
            )}
          </div>

          <AnimatePresence>
            {showPreview && isPreviewFullScreen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="fixed inset-0 z-50 bg-white dark:bg-[#060608]"
              >
                <Preview tree={tree} />
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setIsPreviewFullScreen(false)}
                  title="Exit Fullscreen"
                  className="absolute right-4 top-4 z-50 flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2 text-[11.5px] font-medium text-slate-700 shadow-lg backdrop-blur-xl transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/[0.12] dark:bg-[#11131a]/95 dark:text-slate-200 dark:shadow-black/50 dark:hover:bg-[#1a1d28] dark:hover:text-white"
                >
                  <MinimizeIcon size={14} />
                  <span>Exit</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom panel (terminal) */}
          <AnimatePresence>
            {showBottomPanel && (
              <div className="max-h-[45vh] border-t border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-white/[0.07] dark:bg-[#0b0c10]/90 md:max-h-none">
                <BottomPanel projectId={id} onClose={() => setShowBottomPanel(false)} />
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* AI Chat section */}
        <div className="w-full border-l border-slate-200/80 bg-white/75 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#0b0c10]/85 md:flex md:w-auto">
          <AnimatePresence initial={false}>
            {showAiChat && (
              <AiChat projectId={id} reloadTree={loadTree}/>
            )}
          </AnimatePresence>
        </div>

      </main>

    </div>
  )
}

export default ProjectPage;