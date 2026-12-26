import React, {useEffect, useState} from 'react'
import TopBar from './TopBar'
import ActivityBar from '../components/ActivityBar'
import { AnimatePresence } from 'motion/react';
import Explorer from '../components/Explorer';
import { useParams } from 'react-router-dom';
import { getProjectById } from '../features/project';
import { useDispatch } from 'react-redux';
import { getTree } from '../features/file';
import { setCurrentProject } from '../redux/projectSlice';

const ProjectPage = () => {
    const {id} = useParams();
    const [showPreview, setShowPreview] = useState(false);
    const [showExplorer, setShowExplorer] = useState(false);
    const [showAiChat, setShowAiChat] = useState(false);
    const [showTerminal, setShowTerminal] = useState(false);
    const [tree, setTree] = useState([]);

    const dispatch = useDispatch();

    const handleGetProject = async () => {
        const data = await getProjectById(id);
        dispatch(setCurrentProject(data));
    }

    const loadTree = async () => {
      const data = await getTree(id);
      setTree(data);
    }

    useEffect(()=> {
      handleGetProject();
      loadTree();
    },[id])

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
       <ActivityBar showExplorer={showExplorer} showAiChat={showAiChat} showTerminal={showTerminal} setShowExplorer={setShowExplorer} setShowAiChat={setShowAiChat} setShowTerminal={setShowTerminal} />

       <AnimatePresence initial={false}>
        {showExplorer && (
            <Explorer 
            projectId={id} 
            tree = {tree}
            reloadTree={loadTree}  />
        )}
       </AnimatePresence>
      </main>

    </div>
  )
}

export default ProjectPage
